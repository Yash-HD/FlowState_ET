import { useState, useRef, useEffect } from 'react';
import { X, Send, Mic, MicOff, Volume2, Clock, Calendar } from 'lucide-react';
import { sendViraMessage, createAppointment } from '../../lib/api';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    slots?: SlotOption[];
}

interface SlotOption {
    date: string;
    time: string;
    slot_id: string;
    bay: string;
}

interface ViraPanelProps {
    isOpen: boolean;
    onClose: () => void;
    vin?: string;
}

const TIME_SLOTS = [
    { id: 'AM-1', label: '9:00 AM', time: '09:00' },
    { id: 'AM-2', label: '10:30 AM', time: '10:30' },
    { id: 'PM-1', label: '1:00 PM', time: '13:00' },
    { id: 'PM-2', label: '2:30 PM', time: '14:30' },
    { id: 'PM-3', label: '4:00 PM', time: '16:00' },
];

export default function ViraPanel({ isOpen, onClose, vin }: ViraPanelProps) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [pendingBooking, setPendingBooking] = useState<any>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<any>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        audioRef.current = new Audio();
    }, []);

    const unlockAudio = () => {
        if (audioRef.current && audioRef.current.src === '') {
            audioRef.current.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
            audioRef.current.play().catch(() => { });
        }
    };

    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setMessages([
                {
                    id: 'welcome',
                    role: 'assistant',
                    content: "Hi Rahul! I'm VIRA, your AI vehicle co-pilot. How can I help you today? You can ask me about your vehicle's health, book a service, or get driving tips.",
                    timestamp: new Date(),
                },
            ]);
            unlockAudio();
        }
    }, [isOpen, messages.length]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Web Speech API STT
    const startListening = () => {
        unlockAudio();

        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert('Speech recognition not supported in this browser.');
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = 'en-IN';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            setInput(transcript);
            setIsListening(false);
            handleSend(transcript);
        };

        recognition.onerror = (e: any) => {
            console.error("Speech Recognition Error:", e.error);
            setIsListening(false);
            if (e.error === 'not-allowed') {
                alert('Microphone access denied. Please allow microphone permissions in your browser URL bar.');
            } else if (e.error === 'network') {
                alert('Network error during speech recognition.');
            }
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognitionRef.current = recognition;
        recognition.start();
        setIsListening(true);
    };

    const stopListening = () => {
        recognitionRef.current?.stop();
        setIsListening(false);
    };

    const handleSlotSelect = async (slot: typeof TIME_SLOTS[0], spokenText?: string) => {
        if (!vin || !pendingBooking) return;

        if (!spokenText) {
            const userMsg: Message = {
                id: Date.now().toString(),
                role: 'user',
                content: `Book for ${slot.label}`,
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, userMsg]);
        }
        setIsLoading(true);

        try {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            const dateStr = tomorrow.toISOString().split('T')[0];

            await createAppointment({
                vin,
                owner_name: pendingBooking.owner || 'Owner',
                model: pendingBooking.vehicle || 'Vehicle',
                service_center: 'AutoCare Pune — Hinjawadi Hub',
                type: 'predictive',
                scheduled_date: dateStr,
                scheduled_time: slot.time,
                services: pendingBooking.services || ['General Inspection'],
                notes: 'Booked via VIRA voice agent.',
            });

            // Notify other components (e.g. ServiceScreen) to refresh
            window.dispatchEvent(new CustomEvent('vira-appointment-created'));

            // Provide spoken confirmation as Sarvam Audio
            if (audioRef.current) {
                try {
                    // We use Sarvam purely for TTS here on the frontend side via API if available, 
                    // or just let it be text if no direct TTS. Actually, sendViraMessage does TTS, 
                    // but since we bypassed it, we will just show text. Vira will speak on next interaction.
                } catch (e) { }
            }

            const confirmMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: `✅ Your service has been booked for tomorrow (${dateStr}) at **${slot.label}**. You'll receive a confirmation shortly. Drive safe! 🚗`,
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, confirmMsg]);
            setPendingBooking(null);
        } catch {
            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: "I'm sorry, something went wrong while booking. Please try again.",
                timestamp: new Date(),
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSend = async (text?: string) => {
        const msg = text || input;
        if (!msg.trim()) return;

        unlockAudio();

        const msgLower = msg.toLowerCase();

        // Intercept voice/text slot confirmation bypass
        if (pendingBooking && (msgLower.includes('confirm') || msgLower.includes('book') || msgLower.includes('schedule') || msgLower.includes('yes'))) {
            const matchedSlot = TIME_SLOTS.find(s => {
                const label = s.label.toLowerCase(); // "10:30 am"
                const hourMin = label.split(' ')[0]; // "10:30"
                return msgLower.includes(label) ||
                    msgLower.includes(hourMin) ||
                    msgLower.replace(/[:.]/g, '').includes(hourMin.replace(':', '')); // matches 1030 
            });

            if (matchedSlot) {
                const userMsg: Message = {
                    id: Date.now().toString(),
                    role: 'user',
                    content: msg.trim(),
                    timestamp: new Date(),
                };
                setMessages((prev) => [...prev, userMsg]);
                setInput('');
                await handleSlotSelect(matchedSlot, msg.trim());
                return;
            }
        }

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: msg.trim(),
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        const history = messages.map(m => ({ role: m.role, content: m.content }));

        try {
            const response = await sendViraMessage(msg.trim(), vin, history);

            // Check if VIRA wants to book (concierge_slot is returned)
            if (response.concierge_slot) {
                const rec = response.concierge_slot.recommended_slot;
                const slotInfo = response.concierge_slot;

                // Store booking context
                setPendingBooking({
                    owner: slotInfo.owner,
                    vehicle: slotInfo.vehicle,
                    services: slotInfo.services,
                    severity: slotInfo.severity,
                });

                // Build a message with slot options
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                const dateStr = tomorrow.toISOString().split('T')[0];

                const slotMsg: Message = {
                    id: (Date.now() + 1).toString(),
                    role: 'assistant',
                    content: response.response.split('\n\n📅')[0] + `\n\nI have available slots for tomorrow (${dateStr}). Please pick a time:`,
                    timestamp: new Date(),
                    slots: TIME_SLOTS.map(s => ({
                        date: dateStr,
                        time: s.label,
                        slot_id: s.id,
                        bay: rec?.bay || 'Bay 1',
                    })),
                };
                setMessages(prev => [...prev, slotMsg]);
            } else {
                const assistantMsg: Message = {
                    id: (Date.now() + 1).toString(),
                    role: 'assistant',
                    content: response.response,
                    timestamp: new Date(),
                };
                setMessages((prev) => [...prev, assistantMsg]);
            }

            // Handle Sarvam AI TTS Audio
            if (response.audio_base64 && audioRef.current) {
                setIsSpeaking(true);
                audioRef.current.src = "data:audio/mp3;base64," + response.audio_base64;
                audioRef.current.onended = () => setIsSpeaking(false);
                audioRef.current.onerror = () => setIsSpeaking(false);
                audioRef.current.play().catch(e => {
                    console.error("Audio playback failed because of autoplay policy:", e);
                    setIsSpeaking(false);
                });
            }

        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    id: (Date.now() + 1).toString(),
                    role: 'assistant',
                    content: "I'm sorry, I couldn't process that right now. Please try again.",
                    timestamp: new Date(),
                },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    // Helper component for the header to avoid duplication
    const PanelHeader = () => (
        <div className="flex items-center justify-between px-5 py-4 border-b border-glass-border shrink-0">
            <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isListening ? 'vira-orb-active' : 'vira-orb'} bg-gradient-to-br from-primary to-blue-600`}>
                    <Volume2 className="w-5 h-5 text-white" />
                </div>
                <div>
                    <h3 className="text-sm font-display font-bold text-white">VIRA</h3>
                    <p className="text-[10px] text-slate-400">
                        {isListening ? '🎙️ Listening...' : isLoading ? '⏳ Thinking...' : isSpeaking ? '🔊 Speaking...' : '🟢 Online'}
                    </p>
                </div>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">
                <X className="w-4 h-4 text-slate-400" />
            </button>
        </div>
    );

    return (
        <div className="fixed inset-0 z-[100] flex items-end justify-center">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            {/* Panel */}
            <div className="relative w-full max-w-md h-[85vh] bg-[#0a0d12] border border-glass-border rounded-t-3xl flex flex-col overflow-hidden shadow-2xl transition-all">

                <PanelHeader />

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 scrollbar-hide">
                    {messages.map((msg) => (
                        <div key={msg.id}>
                            <div className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div
                                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.role === 'user'
                                        ? 'bg-primary text-white rounded-br-md'
                                        : 'bg-surface-dark border border-glass-border text-slate-200 rounded-bl-md'
                                        }`}
                                >
                                    {msg.content}
                                </div>
                            </div>
                            {/* Time slot buttons */}
                            {msg.slots && msg.slots.length > 0 && (
                                <div className="mt-3 grid grid-cols-2 gap-2 max-w-[85%]">
                                    {TIME_SLOTS.map((slot) => (
                                        <button
                                            key={slot.id}
                                            onClick={() => handleSlotSelect(slot)}
                                            disabled={isLoading || !pendingBooking}
                                            className="flex items-center gap-2 px-3 py-2.5 bg-primary/10 border border-primary/30 rounded-xl text-sm text-primary font-medium hover:bg-primary/20 hover:border-primary/50 transition-all cursor-pointer disabled:opacity-40"
                                        >
                                            <Clock className="w-3.5 h-3.5" />
                                            {slot.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-surface-dark border border-glass-border rounded-2xl rounded-bl-md px-4 py-3">
                                <div className="flex gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <span className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <span className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="px-4 py-3 border-t border-glass-border">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={isListening ? stopListening : startListening}
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer shrink-0 ${isListening
                                ? 'bg-accent-danger text-white animate-pulse'
                                : 'bg-white/5 text-slate-400 hover:bg-white/10'
                                }`}
                        >
                            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                        </button>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder={isListening ? 'Listening...' : 'Type or speak to VIRA...'}
                            className="flex-1 bg-surface-dark border border-glass-border rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-primary/40 transition-colors"
                        />
                        <button
                            onClick={() => handleSend()}
                            disabled={!input.trim() || isLoading}
                            className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white disabled:opacity-40 cursor-pointer shrink-0 hover:bg-primary-dark transition-colors"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
