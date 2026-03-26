import { useState, useRef, useEffect } from 'react';
import { X, Send, Mic, MicOff, Volume2, Wrench, Sparkles, ThumbsUp, ThumbsDown, CheckCircle2, Clock, Loader2 } from 'lucide-react';
import { sendTechMessage, sendTechFeedback, fetchTechPrediction, completeAppointment } from '../../lib/api';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface TechAssistantPanelProps {
    isOpen: boolean;
    onClose: () => void;
    jobContext: any;
}

export default function TechAssistantPanel({ isOpen, onClose, jobContext }: TechAssistantPanelProps) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 'welcome',
            role: 'assistant',
            content: "Mechanic Copilot active. I have the repair manifest for this vehicle loaded. What diagnostic or procedural assistance do you need?",
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
    const [feedbackText, setFeedbackText] = useState('');
    const [rating, setRating] = useState<number | null>(null);
    const [toast, setToast] = useState<string | null>(null);
    const [feedbackMode, setFeedbackMode] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [prediction, setPrediction] = useState<any>(null);
    const [predictionLoading, setPredictionLoading] = useState(false);

    const isCompleted = jobContext?.status?.toLowerCase().includes('done') || jobContext?.status?.toLowerCase().includes('completed');

    useEffect(() => {
        const isCompleted = jobContext?.status?.toLowerCase().includes('done') || jobContext?.status?.toLowerCase().includes('completed');
        setFeedbackMode(!!isCompleted);
        if (isCompleted) {
            setMessages([{
                id: 'feedback-welcome',
                role: 'assistant',
                content: "Service Completed. I am the Feedback Agent. Please provide any final notes or observations to be included in the owner's service record.",
                timestamp: new Date()
            }]);
        } else {
            setMessages([{
                id: 'welcome',
                role: 'assistant',
                content: "Mechanic Copilot active. I have the repair manifest for this vehicle loaded. What diagnostic or procedural assistance do you need?",
                timestamp: new Date()
            }]);
        }
    }, [jobContext]);

    // Fetch AI prediction from backend when job opens
    useEffect(() => {
        if (jobContext && !isCompleted) {
            setPredictionLoading(true);
            fetchTechPrediction(jobContext)
                .then((data) => setPrediction(data))
                .catch(() => setPrediction({ problem: 'Prediction unavailable.', solution: 'Follow standard procedure.', timeTaken: '—' }))
                .finally(() => setPredictionLoading(false));
        }
    }, [jobContext]);

    const handleFeedbackSubmit = async () => {
        if (rating === null) return;
        try {
            await sendTechFeedback({
                appointment_id: jobContext.id || 'unknown',
                rating,
                comment: feedbackText,
                context: jobContext
            });
            setFeedbackSubmitted(true);
        } catch (error) {
            console.error("Feedback submission failed:", error);
        }
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if (!audioRef.current) {
            audioRef.current = new Audio();
        }
    }, []);

    const unlockAudio = () => {
        if (audioRef.current) {
            audioRef.current.play().catch(() => { });
            audioRef.current.pause();
            audioRef.current.src = "";
        }
    };

    const handleSend = async (text?: string) => {
        const msg = text || input;
        if (!msg.trim()) return;

        unlockAudio();

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: msg.trim(),
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMsg]);
        setInput('');

        // In feedback mode, auto-submit the feedback and lock the panel
        if (feedbackMode) {
            setIsLoading(true);
            try {
                await sendTechFeedback({
                    appointment_id: jobContext?.id || 'unknown',
                    rating: 1,
                    comment: msg.trim(),
                    context: jobContext
                });
            } catch (e) {
                console.error("Feedback submission failed:", e);
            } finally {
                setIsLoading(false);
            }
            setFeedbackSubmitted(true);
            return;
        }

        setIsLoading(true);

        try {
            const response = await sendTechMessage(userMsg.content, jobContext);

            const assistantMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: response.text,
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, assistantMsg]);

            if (response.audio_base64 && audioRef.current) {
                setIsSpeaking(true);
                audioRef.current.src = "data:audio/mp3;base64," + response.audio_base64;
                audioRef.current.onended = () => setIsSpeaking(false);
                audioRef.current.onerror = () => setIsSpeaking(false);
                audioRef.current.play().catch(e => {
                    console.error("Audio playback failed:", e);
                    setIsSpeaking(false);
                });
            }
        } catch (error) {
            console.error('Failed to send tech message:', error);
            setMessages((prev) => [...prev, {
                id: Date.now().toString(),
                role: 'assistant',
                content: 'System Error: Unable to reach Technical database.',
                timestamp: new Date(),
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const startListening = () => {
        unlockAudio();

        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert('Speech recognition not supported in this browser.');
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => setIsListening(true);
        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            setInput(transcript);
            handleSend(transcript);
        };
        recognition.onerror = (e: any) => {
            console.error("Speech Error:", e);
            setIsListening(false);
        };
        recognition.onend = () => setIsListening(false);

        recognition.start();
    };

    return (
        <div
            className={`fixed inset-y-0 right-0 w-full md:w-[400px] bg-slate-900 border-l border-slate-700 shadow-2xl transform transition-transform duration-300 ease-in-out z-50 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
        >
            <div className="p-4 border-b border-slate-800 bg-slate-900/50 backdrop-blur-xl flex justify-between items-center shrink-0">
                <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary relative">
                        <Wrench size={20} />
                        {isSpeaking && (
                            <span className="absolute -top-1 -right-1 flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                            </span>
                        )}
                    </div>
                    <div>
                        <h2 className="text-white font-bold font-display">Tech Copilot</h2>
                        <div className="flex items-center gap-1.5 text-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-emerald-400">System Online</span>
                        </div>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Context Header */}
            {jobContext && (
                <div className="p-3 bg-slate-800/50 text-xs border-b border-slate-800 shrink-0">
                    <div className="flex justify-between items-center text-slate-300">
                        <span className="font-bold text-white uppercase">{jobContext.vehicle || 'Unknown Vehicle'}</span>
                        <span>{jobContext.bay}</span>
                    </div>
                    <div className="mt-1 text-slate-400 truncate">Job: {jobContext.status}</div>
                </div>
            )}

            {/* AI Prediction Section (Only for Ongoing) */}
            {jobContext && !isCompleted && (
                <div className="m-4 p-4 rounded-xl bg-primary/5 border border-primary/20 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Sparkles size={40} className="text-primary" />
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                        <Sparkles size={16} className="text-primary" />
                        <h3 className="text-xs font-bold text-white uppercase tracking-wider">AI Prediction</h3>
                    </div>

                    {predictionLoading ? (
                        <div className="flex flex-col items-center justify-center py-6 gap-2">
                            <Loader2 size={24} className="text-primary animate-spin" />
                            <p className="text-[10px] text-slate-500 font-medium">Analyzing vehicle telemetry & inventory...</p>
                        </div>
                    ) : prediction ? (
                        <div className="space-y-3">
                            <div>
                                <p className="text-[10px] text-slate-500 uppercase font-bold mb-0.5">Likely Problem</p>
                                <p className="text-sm text-slate-200">{prediction.problem}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-500 uppercase font-bold mb-0.5">Recommended Solution</p>
                                <p className="text-sm text-slate-200">{prediction.solution}</p>
                            </div>
                            {prediction.partsNeeded && prediction.partsNeeded.length > 0 && (
                                <div>
                                    <p className="text-[10px] text-slate-500 uppercase font-bold mb-0.5">Parts Required</p>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                        {prediction.partsNeeded.map((p: string, i: number) => (
                                            <span key={i} className="px-1.5 py-0.5 rounded bg-primary/20 text-primary text-[10px] border border-primary/30">{p}</span>
                                        ))}
                                    </div>
                                </div>
                            )}
                            <div className="flex items-center gap-1.5 pt-1">
                                <Clock size={12} className="text-primary" />
                                <span className="text-[10px] text-primary font-bold uppercase">Estimated Time: {prediction.timeTaken}</span>
                            </div>
                        </div>
                    ) : (
                        <div className="py-2">
                            <p className="text-xs text-slate-500 italic">Select a job to see AI predictions</p>
                        </div>
                    )}
                </div>
            )}

            {/* FEEDBACK SUBMITTED — Lock screen */}
            {feedbackSubmitted ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                    <div className="size-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500/50 flex items-center justify-center mb-6">
                        <CheckCircle2 size={40} className="text-emerald-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Feedback Noted</h3>
                    <p className="text-slate-400 text-sm mb-6">Thank you for your time. The service record has been updated.</p>
                    <button
                        onClick={onClose}
                        className="px-6 py-3 bg-slate-800 text-white rounded-xl border border-slate-700 hover:bg-slate-700 transition-colors cursor-pointer font-medium"
                    >
                        Close Panel
                    </button>
                </div>
            ) : (
                <>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[85%] rounded-2xl p-4 ${msg.role === 'user'
                                        ? 'bg-primary text-white rounded-br-none'
                                        : 'bg-slate-800/80 text-slate-200 rounded-bl-none border border-slate-700/50'
                                        }`}
                                >
                                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                                    <div
                                        className={`text-[10px] mt-2 flex items-center gap-1 ${msg.role === 'user' ? 'text-blue-200' : 'text-slate-500'
                                            }`}
                                    >
                                        {msg.role === 'assistant' && msg.id !== 'welcome' && (
                                            <Volume2 size={12} className="mr-1" />
                                        )}
                                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl rounded-bl-none p-4 w-16 flex justify-center">
                                    <div className="flex gap-1">
                                        <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="p-4 border-t border-slate-800 bg-slate-900 shrink-0">
                        <div className="relative flex items-center mb-3">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                placeholder={feedbackMode ? "Dictate closing notes for the vehicle owner..." : "Ask for torque specs, procedures..."}
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl pl-4 pr-24 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                            />
                            <div className="absolute right-2 flex items-center gap-1">
                                <button
                                    onClick={isListening ? () => setIsListening(false) : startListening}
                                    className={`p-2 rounded-lg transition-colors ${isListening
                                        ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30'
                                        : 'text-slate-400 hover:text-white hover:bg-slate-700'
                                        }`}
                                    title={isListening ? "Stop listening" : "Start Voice Input"}
                                >
                                    {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                                </button>
                                <button
                                    onClick={() => handleSend()}
                                    disabled={!input.trim() || isLoading}
                                    className="p-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                        </div>

                        {!feedbackMode && (
                            <button
                                onClick={async () => {
                                    // Mark appointment as completed on backend
                                    if (jobContext?.id) {
                                        try {
                                            await completeAppointment(jobContext.id);
                                        } catch (e) {
                                            console.error('Failed to complete appointment:', e);
                                        }
                                    }
                                    setFeedbackMode(true);
                                    setToast(`Bill & Feedback Form sent directly to ${jobContext.owner_name || 'the owner'}'s email!`);
                                    setTimeout(() => setToast(null), 4000);
                                    setMessages([{
                                        id: 'feedback-welcome',
                                        role: 'assistant',
                                        content: "Service Completed. I am the Feedback Agent. Please dictate any final notes or observations to be included in the owner's service record.",
                                        timestamp: new Date()
                                    }]);
                                }}
                                className="w-full bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 font-bold py-3 mt-1 rounded-xl border border-emerald-500/30 transition-colors flex justify-center items-center gap-2 cursor-pointer"
                            >
                                <CheckCircle2 size={18} /> Complete Service & Trigger Email
                            </button>
                        )}
                    </div>
                </>
            )}

            {/* Toast Notification */}
            {toast && (
                <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-5 w-auto whitespace-nowrap">
                    <div className="bg-emerald-500/90 border border-emerald-500 backdrop-blur-xl text-emerald-50 px-4 py-2.5 rounded-full flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                        <CheckCircle2 size={16} />
                        <span className="font-semibold text-xs">{toast}</span>
                    </div>
                </div>
            )}
        </div>
    );
}
