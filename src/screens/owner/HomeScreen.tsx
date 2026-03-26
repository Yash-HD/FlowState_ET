import { useEffect, useState } from 'react';
import { AlertTriangle, Calendar, Fuel, Gauge, TrendingUp, Mic, X, Wrench, Clock, Star } from 'lucide-react';
import { fetchVehicle, fetchAlerts, createAppointment, fetchAppointments, submitFeedback } from '../../lib/api';
import LoadingSkeleton from '../../components/shared/LoadingSkeleton';

interface HomeScreenProps {
    vin: string;
    onOpenVira: () => void;
}

export default function HomeScreen({ vin, onOpenVira }: HomeScreenProps) {
    const [vehicle, setVehicle] = useState<any>(null);
    const [alerts, setAlerts] = useState<any[]>([]);
    const [bookingStatus, setBookingStatus] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [showBooking, setShowBooking] = useState(false);
    const [bookForm, setBookForm] = useState({ service: 'General Inspection', date: '', time: '09:00', notes: '' });
    const [manualBookStatus, setManualBookStatus] = useState<string | null>(null);
    const [showSlotPicker, setShowSlotPicker] = useState(false);
    const [pendingAlert, setPendingAlert] = useState<any>(null);
    const [latestAppointment, setLatestAppointment] = useState<any>(null);
    const [feedbackRating, setFeedbackRating] = useState(0);
    const [feedbackComment, setFeedbackComment] = useState('');
    const [feedbackSubmittedStatus, setFeedbackSubmittedStatus] = useState(false);

    useEffect(() => {
        setLoading(true);
        Promise.all([
            fetchVehicle(vin).then(setVehicle),
            fetchAlerts({ vin }).then((d) => setAlerts(d.alerts || [])),
            fetchAppointments({ vin }).then((d) => {
                const sorted = (d.appointments || []).sort((a: any, b: any) =>
                    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
                );
                setLatestAppointment(sorted[0]);
            }),
        ]).finally(() => setLoading(false));
    }, [vin]);

    useEffect(() => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        setBookForm(f => ({ ...f, date: tomorrow.toISOString().split('T')[0] }));
    }, []);

    if (loading) {
        return (
            <div className="px-6 pt-6 pb-32 space-y-4">
                <LoadingSkeleton variant="stat" count={2} />
                <LoadingSkeleton variant="card" count={1} />
            </div>
        );
    }

    const QUICK_SLOTS = [
        { label: '9:00 AM', time: '09:00' },
        { label: '10:30 AM', time: '10:30' },
        { label: '1:00 PM', time: '13:00' },
        { label: '2:30 PM', time: '14:30' },
        { label: '4:00 PM', time: '16:00' },
    ];

    const handleBookService = (alert: any) => {
        setPendingAlert(alert);
        setShowSlotPicker(true);
    };

    const confirmSlotBooking = async (slot: typeof QUICK_SLOTS[0]) => {
        if (!vehicle || !pendingAlert) return;
        setBookingStatus('booking');
        setShowSlotPicker(false);
        try {
            const nextDay = getTomorrow();
            await createAppointment({
                vin: vehicle.vin,
                owner_name: vehicle.owner_name,
                model: vehicle.model,
                service_center: vehicle.service_center,
                type: pendingAlert.severity === 'critical' ? 'emergency' : 'predictive',
                scheduled_date: nextDay,
                scheduled_time: slot.time,
                services: [pendingAlert.title],
                notes: `Booked via Dashboard — ${pendingAlert.description}`,
            });
            setBookingStatus(`booked-${slot.label}`);
            setTimeout(() => { setBookingStatus(null); setPendingAlert(null); }, 4000);
        } catch {
            setBookingStatus('error');
        }
    };

    const handleManualBook = async () => {
        if (!vehicle || !bookForm.date) return;
        setManualBookStatus('booking');
        try {
            await createAppointment({
                vin: vehicle.vin,
                owner_name: vehicle.owner_name,
                model: vehicle.model,
                service_center: vehicle.service_center,
                type: 'preventive',
                scheduled_date: bookForm.date,
                scheduled_time: bookForm.time,
                services: [bookForm.service],
                notes: bookForm.notes || 'Booked manually by owner.',
            });
            setManualBookStatus('booked');
            setTimeout(() => {
                setManualBookStatus(null);
                setShowBooking(false);
                setBookForm(f => ({ ...f, service: 'General Inspection', notes: '' }));
            }, 2000);
        } catch {
            setManualBookStatus('error');
        }
    };

    const handleFeedbackSubmit = async () => {
        if (!latestAppointment || feedbackRating === 0) return;
        try {
            await submitFeedback({
                vin,
                appointment_id: latestAppointment.id,
                rating: feedbackRating,
                comment: feedbackComment,
                owner_name: vehicle.owner_name
            });
            setFeedbackSubmittedStatus(true);
            setTimeout(() => {
                setLatestAppointment({ ...latestAppointment, feedback_given: true });
            }, 3000);
        } catch (e) {
            console.error('Feedback failed:', e);
        }
    };

    const isServiceCompleted = latestAppointment?.status === 'completed' && !!latestAppointment?.completed_at && !latestAppointment?.feedback_given;

    const topAlert = alerts.filter((a) => !a.acknowledged).sort((a, b) => {
        const sev = { critical: 0, high: 1, medium: 2, low: 3 };
        return (sev[a.severity as keyof typeof sev] ?? 4) - (sev[b.severity as keyof typeof sev] ?? 4);
    })[0];

    const rawHealthScore = vehicle?.health_score ?? 0;
    const healthScore = isServiceCompleted ? 100 : rawHealthScore;
    const healthColor = healthScore >= 80 ? 'text-emerald-400' : healthScore >= 50 ? 'text-accent-warning' : 'text-accent-danger';

    const serviceOptions = [
        'General Inspection',
        'Oil & Filter Change',
        'Brake Inspection',
        'Engine Diagnostics',
        'Battery Check',
        'Tyre Rotation',
        'Full Service',
    ];

    return (
        <>
            <header className="flex items-center justify-between px-6 pt-6 pb-4 z-30">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-cover bg-center border border-white/20 shadow-lg" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDQqA8QEqN101Jq8rE_l4yU0jKjQ-SgA31jUj8E-C0qgTItYJ44jN8R3H5d_A2kYnF57E4eXb3o0r5w5sZqFqRkVb60T_7u_5N4k-FpM-c5k7Yc-aX_aV7a-44')" }} />
                    <div>
                        <h1 className="text-white text-lg font-bold leading-tight">Hello, {vehicle?.owner_name?.split(' ')[0] || '...'}</h1>
                        <p className="text-xs text-slate-400">{vehicle?.model} • {vehicle?.mileage_km?.toLocaleString()} km</p>
                    </div>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto px-6 pb-32 z-10 scrollbar-hide">
                {/* Car Visual with Health Score */}
                <section className="relative w-full aspect-[4/3] mb-6">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent rounded-2xl border border-white/10 overflow-hidden shadow-neon">
                        <div className="absolute inset-0 flex items-center justify-center p-4">
                            <img
                                className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] filter brightness-90 contrast-125 transition-all duration-700"
                                alt="Vehicle"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0dIaDt_6jruTWBnTPu6gl2-BXlLoBBEWe85T2CHrf9EA9PjWxoNeiFoc9HEi-msY9fRF16Wts341qf9r8O8d7ora3ohHu0QpRnXLbY8uuwCDPh1RAaFkkAOcPgqywOkzG326XPIvAHsniGS6KNDrwKy_9B-6JSHLNLO1PleAca0NbIWkNHWvSHnsuGQu0ud8VC1Gn6lveWYFNca9fgJ2zPUukptmoTidO2ZIq3REh8DHyMC31qM8MkX4LvinpChTlQv2I_2jUWsg"
                            />

                            {!isServiceCompleted && (
                                <>
                                    {/* Faulty Part Highlight (Demo: Front Brake Pads) */}
                                    <div className="absolute left-[34%] top-[65%] -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-20">
                                        <div className="absolute inset-0 w-8 h-8 bg-red-500/40 rounded-full animate-ping blur-sm" />
                                        <div className="relative w-6 h-6 bg-red-500/60 rounded-full border-2 border-red-400 flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.8)] backdrop-blur-sm">
                                            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                                        </div>
                                        <div className="absolute mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-red-950/80 border border-red-500/50 px-2 py-1 rounded text-[10px] font-bold text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                            CRITICAL: Brake Pad
                                        </div>
                                    </div>

                                    {/* Faulty Part Highlight (Demo: Rear Brake Pads) */}
                                    <div className="absolute left-[78%] top-[55%] -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-20">
                                        <div className="absolute inset-0 w-8 h-8 bg-red-500/40 rounded-full animate-ping blur-sm" />
                                        <div className="relative w-6 h-6 bg-red-500/60 rounded-full border-2 border-red-400 flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.8)] backdrop-blur-sm">
                                            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                                        </div>
                                        <div className="absolute mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-red-950/80 border border-red-500/50 px-2 py-1 rounded text-[10px] font-bold text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                            CRITICAL: Brake Pad
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                        <div className="absolute top-4 right-4 flex flex-col items-end">
                            <div className="text-[10px] text-primary font-mono tracking-widest mb-1">HEALTH SCORE</div>
                            <div className={`text-4xl font-bold drop-shadow-lg ${healthColor}`}>
                                {healthScore}<span className="text-lg text-primary">%</span>
                            </div>
                        </div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/5 rounded-full blur-3xl animate-pulse -z-10" />
                    </div>
                </section>

                {/* Alert Card — from API OR Feedback Form if service completed */}
                {isServiceCompleted ? (
                    <section className="mb-6">
                        <div className="glass-panel rounded-xl p-5 border-l-4 border-l-emerald-500 relative overflow-hidden">
                            {feedbackSubmittedStatus ? (
                                <div className="text-center py-6">
                                    <div className="w-14 h-14 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-3 text-emerald-400">
                                        <Wrench size={28} />
                                    </div>
                                    <p className="text-lg font-bold text-white">Feedback Received!</p>
                                    <p className="text-sm text-slate-400 mt-1">Thank you for helping us improve our service.</p>
                                </div>
                            ) : (
                                <>
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center gap-2">
                                            <Star className="w-5 h-5 text-emerald-400" />
                                            <span className="text-xs font-bold tracking-wider uppercase text-emerald-400">
                                                Service Complete
                                            </span>
                                        </div>
                                        <span className="text-[10px] text-slate-400">Your feedback matters</span>
                                    </div>
                                    <h3 className="text-white font-bold text-base leading-tight mb-2">How was your service?</h3>
                                    <p className="text-slate-300 text-sm mb-4 leading-relaxed">Rate your experience and help us serve you better.</p>

                                    <div className="flex justify-center gap-3 mb-4">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                onClick={() => setFeedbackRating(star)}
                                                className="transition-transform hover:scale-125 cursor-pointer"
                                            >
                                                <Star
                                                    size={28}
                                                    className={feedbackRating >= star ? 'fill-primary text-primary' : 'text-slate-600'}
                                                />
                                            </button>
                                        ))}
                                    </div>

                                    <textarea
                                        placeholder="Share your experience..."
                                        value={feedbackComment}
                                        onChange={(e) => setFeedbackComment(e.target.value)}
                                        className="w-full bg-black/30 border border-glass-border rounded-lg p-3 text-sm text-white placeholder-slate-500 mb-4 outline-none focus:border-primary h-20 resize-none"
                                    />

                                    <button
                                        onClick={handleFeedbackSubmit}
                                        disabled={feedbackRating === 0}
                                        className="w-full py-3 px-4 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 backdrop-blur-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-40"
                                    >
                                        <Star className="text-emerald-400 w-4 h-4" />
                                        <span className="text-sm font-semibold text-emerald-400">Submit Feedback</span>
                                    </button>
                                </>
                            )}
                        </div>
                    </section>
                ) : topAlert && (
                    <section className="mb-6">
                        <div className={`glass-panel rounded-xl p-5 border-l-4 relative overflow-hidden ${topAlert.severity === 'critical' ? 'border-l-accent-danger' : topAlert.severity === 'high' ? 'border-l-accent-amber' : 'border-l-primary'
                            }`}>
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex items-center gap-2">
                                    <AlertTriangle className={`animate-pulse w-5 h-5 ${topAlert.severity === 'critical' ? 'text-accent-danger' : 'text-accent-amber'
                                        }`} />
                                    <span className={`text-xs font-bold tracking-wider uppercase ${topAlert.severity === 'critical' ? 'text-accent-danger' : 'text-accent-amber'
                                        }`}>
                                        {topAlert.severity === 'critical' ? '⚠️ CRITICAL' : 'Action Required'}
                                    </span>
                                </div>
                                <span className="text-[10px] text-slate-400">{topAlert.agent} AI • {Math.round(topAlert.confidence * 100)}% confidence</span>
                            </div>
                            <h3 className="text-white font-bold text-base leading-tight mb-2">{topAlert.title.replace(/⚠️ CRITICAL: /, '')}</h3>
                            <p className="text-slate-300 text-sm mb-4 leading-relaxed">{topAlert.description}</p>
                            <button
                                onClick={() => handleBookService(topAlert)}
                                disabled={bookingStatus === 'booking'}
                                className="w-full py-3 px-4 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md flex items-center justify-center gap-2 transition-all cursor-pointer"
                            >
                                {bookingStatus === 'booking' ? (
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : bookingStatus?.startsWith('booked-') ? (
                                    <span className="text-sm font-semibold text-emerald-400">✓ Booked for Tomorrow {bookingStatus.replace('booked-', '')} </span>
                                ) : (
                                    <>
                                        <Calendar className="text-primary w-4 h-4" />
                                        <span className="text-sm font-semibold text-white">Book Service</span>
                                    </>
                                )}
                            </button>

                            {/* Slot Picker */}
                            {showSlotPicker && (
                                <div className="mt-3 bg-black/40 border border-glass-border rounded-xl p-3">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs text-slate-400 font-medium">Pick a time for tomorrow:</span>
                                        <button onClick={() => setShowSlotPicker(false)} className="text-slate-500 hover:text-white cursor-pointer">
                                            <X className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2">
                                        {QUICK_SLOTS.map((slot) => (
                                            <button
                                                key={slot.time}
                                                onClick={() => confirmSlotBooking(slot)}
                                                className="flex items-center justify-center gap-1.5 px-2 py-2 bg-primary/10 border border-primary/30 rounded-lg text-xs text-primary font-semibold hover:bg-primary/20 hover:border-primary/50 transition-all cursor-pointer"
                                            >
                                                <Clock className="w-3 h-3" />
                                                {slot.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {/* Telemetry Stats */}
                <section className="grid grid-cols-2 gap-4 mb-6">
                    <div className="glass-panel rounded-xl p-4 flex flex-col justify-between h-32">
                        <div className="flex justify-between items-start">
                            <Fuel className="text-slate-400 w-5 h-5" />
                            <span className="text-[10px] text-slate-500 uppercase">Oil Life</span>
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-white">{vehicle?.telemetry?.oil_life_pct ?? '--'}<span className="text-sm font-normal text-slate-400 ml-1">%</span></div>
                            <div className="w-full bg-white/10 h-1 mt-2 rounded-full overflow-hidden">
                                <div className="bg-primary h-full transition-all" style={{ width: `${vehicle?.telemetry?.oil_life_pct ?? 0}%` }} />
                            </div>
                        </div>
                    </div>
                    <div className="glass-panel rounded-xl p-4 flex flex-col justify-between h-32">
                        <div className="flex justify-between items-start">
                            <Gauge className="text-slate-400 w-5 h-5" />
                            <span className="text-[10px] text-slate-500 uppercase">Brake Wear</span>
                        </div>
                        <div>
                            <div className={`text-2xl font-bold ${(vehicle?.telemetry?.brake_wear_pct ?? 100) < 30 ? 'text-accent-danger' : 'text-emerald-400'}`}>
                                {vehicle?.telemetry?.brake_wear_pct ?? '--'}<span className="text-sm font-normal text-slate-400 ml-1">%</span>
                            </div>
                            <div className="text-[10px] mt-1 flex items-center gap-1">
                                {(vehicle?.telemetry?.brake_wear_pct ?? 100) < 30 ? (
                                    <span className="text-accent-danger">⚠ Replace soon</span>
                                ) : (
                                    <><TrendingUp className="w-3 h-3 text-emerald-500" /><span className="text-emerald-500">Good condition</span></>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* More telemetry */}
                <section className="grid grid-cols-3 gap-3 mb-8">
                    <div className="glass-panel rounded-xl p-3 text-center">
                        <div className="text-[10px] text-slate-500 mb-1">Battery</div>
                        <div className={`text-lg font-bold ${(vehicle?.telemetry?.battery_voltage ?? 12.5) < 12 ? 'text-accent-danger' : 'text-white'}`}>
                            {vehicle?.telemetry?.battery_voltage ?? '--'}V
                        </div>
                    </div>
                    <div className="glass-panel rounded-xl p-3 text-center">
                        <div className="text-[10px] text-slate-500 mb-1">Engine °C</div>
                        <div className={`text-lg font-bold ${(vehicle?.telemetry?.engine_temp_c ?? 90) > 100 ? 'text-accent-danger' : 'text-white'}`}>
                            {vehicle?.telemetry?.engine_temp_c ?? '--'}°
                        </div>
                    </div>
                    <div className="glass-panel rounded-xl p-3 text-center">
                        <div className="text-[10px] text-slate-500 mb-1">Coolant</div>
                        <div className={`text-lg font-bold ${(vehicle?.telemetry?.coolant_level_pct ?? 80) < 60 ? 'text-accent-warning' : 'text-white'}`}>
                            {vehicle?.telemetry?.coolant_level_pct ?? '--'}%
                        </div>
                    </div>
                </section>

                {/* DTC Codes */}
                {vehicle?.dtc_codes?.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-sm font-semibold text-slate-400 mb-3">Active Fault Codes</h3>
                        <div className="flex flex-wrap gap-2">
                            {vehicle.dtc_codes.map((code: string) => (
                                <span key={code} className="px-3 py-1.5 rounded-lg bg-accent-danger/10 border border-accent-danger/20 text-accent-danger text-xs font-mono font-semibold">
                                    {code}
                                </span>
                            ))}
                        </div>
                    </section>
                )}

                {/* Action Buttons */}
                <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 max-w-md flex gap-3">
                    <button
                        onClick={onOpenVira}
                        className="bg-gradient-to-r from-primary to-blue-600 text-white font-bold py-3 px-6 rounded-full shadow-neon hover:shadow-[0_0_25px_rgba(13,127,242,0.6)] transition-all transform hover:scale-105 flex items-center gap-2 cursor-pointer"
                    >
                        <Mic className="w-5 h-5" />
                        Speak to VIRA
                    </button>
                </div>
            </div>

            {/* Book Service Modal */}
            {showBooking && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowBooking(false)} />
                    <div className="relative w-full max-w-sm mx-4 bg-[#0a0d12] border border-glass-border rounded-2xl p-6 shadow-2xl">
                        <div className="flex justify-between items-center mb-5">
                            <h2 className="text-white font-bold text-lg">Book a Service</h2>
                            <button onClick={() => setShowBooking(false)} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 cursor-pointer">
                                <X className="w-4 h-4 text-slate-400" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-slate-400 block mb-1.5">Service Type</label>
                                <select
                                    value={bookForm.service}
                                    onChange={e => setBookForm(f => ({ ...f, service: e.target.value }))}
                                    className="w-full bg-surface-dark border border-glass-border rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-primary/40"
                                >
                                    {serviceOptions.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-xs text-slate-400 block mb-1.5">Date</label>
                                    <input
                                        type="date"
                                        value={bookForm.date}
                                        onChange={e => setBookForm(f => ({ ...f, date: e.target.value }))}
                                        className="w-full bg-surface-dark border border-glass-border rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-primary/40"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs text-slate-400 block mb-1.5">Time</label>
                                    <select
                                        value={bookForm.time}
                                        onChange={e => setBookForm(f => ({ ...f, time: e.target.value }))}
                                        className="w-full bg-surface-dark border border-glass-border rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-primary/40"
                                    >
                                        {['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00'].map(t => (
                                            <option key={t} value={t}>{t}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="text-xs text-slate-400 block mb-1.5">Notes (optional)</label>
                                <input
                                    type="text"
                                    value={bookForm.notes}
                                    onChange={e => setBookForm(f => ({ ...f, notes: e.target.value }))}
                                    placeholder="Any specific concerns..."
                                    className="w-full bg-surface-dark border border-glass-border rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-primary/40"
                                />
                            </div>
                            <button
                                onClick={handleManualBook}
                                disabled={manualBookStatus === 'booking' || !bookForm.date}
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-blue-600 text-white font-bold text-sm hover:opacity-90 transition-all cursor-pointer disabled:opacity-40 flex items-center justify-center gap-2"
                            >
                                {manualBookStatus === 'booking' ? (
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : manualBookStatus === 'booked' ? (
                                    <span className="text-emerald-300">✓ Service Booked!</span>
                                ) : (
                                    <>
                                        <Calendar className="w-4 h-4" />
                                        Confirm Booking
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

function getTomorrow(): string {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
}
