import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Send, Mic, MicOff, Volume2, BookOpen } from 'lucide-react';
import { sendManualMessage } from '../../lib/api';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface ManualPanelProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ManualPanel({ isOpen, onClose }: ManualPanelProps) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 'welcome',
            role: 'assistant',
            content: "Hi! I'm your digital Owner's Manual Assistant. I've been trained on your vehicle's specific service requirements. What would you like to know?",
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<any>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        audioRef.current = new Audio();
    }, []);

    const unlockAudio = () => {
        if (audioRef.current && audioRef.current.src === '') {
            // Play a tiny silent wav to unlock the audio context for this user gesture
            audioRef.current.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
            audioRef.current.play().catch(() => { });
        }
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Web Speech API STT
    const startListening = () => {
        unlockAudio(); // unlock early during user click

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
            // Auto-send after voice input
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

    const handleSend = async (text?: string) => {
        const msg = text || input;
        if (!msg.trim()) return;

        unlockAudio(); // unlock early on send click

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
            const response = await sendManualMessage(msg.trim(), history);
            const assistantMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: response.response,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, assistantMsg]);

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

    return createPortal(
        <div className="fixed inset-0 z-[100] flex items-end justify-center">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            {/* Panel */}
            <div className="relative w-full max-w-md h-[85vh] bg-[#0a0d12] border border-glass-border rounded-t-3xl flex flex-col overflow-hidden shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-glass-border">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isListening ? 'animate-pulse' : ''} bg-gradient-to-br from-indigo-500 to-purple-600`}>
                            <BookOpen className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h3 className="text-sm font-display font-bold text-white">MANUAL GPT</h3>
                            <p className="text-[10px] text-slate-400">
                                {isListening ? '🎙️ Listening...' : isLoading ? '⏳ Thinking...' : isSpeaking ? '🔊 Speaking...' : '🟢 Online'}
                            </p>
                        </div>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">
                        <X className="w-4 h-4 text-slate-400" />
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 scrollbar-hide">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div
                                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.role === 'user'
                                    ? 'bg-primary text-white rounded-br-md'
                                    : 'bg-surface-dark border border-glass-border text-slate-200 rounded-bl-md'
                                    }`}
                            >
                                {msg.content}
                            </div>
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
                            placeholder={isListening ? 'Listening...' : 'Ask about oil life, tire pressure...'}
                            className="flex-1 bg-surface-dark border border-glass-border rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500/40 transition-colors"
                        />
                        <button
                            onClick={() => handleSend()}
                            disabled={!input.trim() || isLoading}
                            className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white disabled:opacity-40 cursor-pointer shrink-0 hover:bg-indigo-600 transition-colors"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
}
