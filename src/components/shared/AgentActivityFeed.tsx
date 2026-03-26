import { useState, useEffect, useRef } from 'react';

interface AgentEvent {
    type: string;
    agent: string;
    data?: any;
    timestamp: string;
}

const AGENT_COLORS: Record<string, string> = {
    NEXUS: '#8b5cf6',
    COGNOS: '#06b6d4',
    VIRA: '#10b981',
    COMMANDER: '#f59e0b',
    FLEET: '#3b82f6',
    SENTINEL: '#ef4444',
    LOOP: '#ec4899',
};

const AGENT_ICONS: Record<string, string> = {
    NEXUS: 'hub',
    COGNOS: 'psychology',
    VIRA: 'record_voice_over',
    COMMANDER: 'assignment_ind',
    FLEET: 'analytics',
    SENTINEL: 'shield',
    LOOP: 'loop',
};

export default function AgentActivityFeed({ maxEvents = 20 }: { maxEvents?: number }) {
    const [events, setEvents] = useState<AgentEvent[]>([]);
    const [connected, setConnected] = useState(false);
    const feedRef = useRef<HTMLDivElement>(null);
    const wsRef = useRef<WebSocket | null>(null);

    useEffect(() => {
        const connect = () => {
            try {
                const ws = new WebSocket('ws://localhost:8000/ws');
                wsRef.current = ws;

                ws.onopen = () => setConnected(true);
                ws.onclose = () => {
                    setConnected(false);
                    // Reconnect after 3 seconds
                    setTimeout(connect, 3000);
                };
                ws.onerror = () => setConnected(false);
                ws.onmessage = (e) => {
                    try {
                        const event: AgentEvent = JSON.parse(e.data);
                        setEvents((prev) => [...prev.slice(-(maxEvents - 1)), event]);
                    } catch { }
                };
            } catch {
                setTimeout(connect, 3000);
            }
        };

        connect();
        return () => wsRef.current?.close();
    }, [maxEvents]);

    // Auto-scroll
    useEffect(() => {
        if (feedRef.current) {
            feedRef.current.scrollTop = feedRef.current.scrollHeight;
        }
    }, [events]);

    const formatTime = (ts: string) => {
        try {
            return new Date(ts).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        } catch {
            return ts;
        }
    };

    const formatEvent = (event: AgentEvent) => {
        switch (event.type) {
            case 'nexus_pipeline':
                return `Pipeline executed: ${event.data?.steps?.join(' → ') || 'N/A'} — Severity: ${event.data?.severity || 'N/A'}`;
            case 'diagnosis_complete':
                return `Diagnosis complete for ${event.data?.vin || 'vehicle'} — Severity: ${event.data?.severity || 'N/A'}`;
            case 'vira_response':
                return `Response generated for ${event.data?.vin || 'vehicle'} (${event.data?.powered_by || 'rule'})`;
            case 'appointment_created':
                return `New appointment: ${event.data?.id || 'N/A'} — ${event.data?.owner_name || ''} at ${event.data?.service_center || ''}`;
            case 'technician_assigned':
                return `${event.data?.technician?.name || 'Tech'} assigned to ${event.data?.bay || 'bay'} for ${event.data?.appointment_id || 'apt'}`;
            case 'feedback_received':
                return `Feedback: ${event.data?.rating}/5 for ${event.data?.vin || 'vehicle'}`;
            default:
                return event.type.replace(/_/g, ' ');
        }
    };

    return (
        <div className="bg-card-bg border border-glass-border rounded-xl overflow-hidden">
            {/* Header */}
            <div className="px-4 py-3 border-b border-glass-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg text-primary">stream</span>
                    <h3 className="text-sm font-semibold text-white">Agent Activity</h3>
                </div>
                <div className="flex items-center gap-1.5">
                    <span className={`size-2 rounded-full ${connected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
                    <span className="text-xs text-slate-400">{connected ? 'Live' : 'Offline'}</span>
                </div>
            </div>

            {/* Feed */}
            <div ref={feedRef} className="max-h-[400px] overflow-y-auto scrollbar-thin">
                {events.length === 0 ? (
                    <div className="px-4 py-8 text-center">
                        <span className="material-symbols-outlined text-4xl text-slate-600 mb-2">hub</span>
                        <p className="text-sm text-slate-500">Waiting for agent activity…</p>
                        <p className="text-xs text-slate-600 mt-1">Events will appear here in real-time</p>
                    </div>
                ) : (
                    events.map((event, i) => {
                        const color = AGENT_COLORS[event.agent] || '#64748b';
                        const icon = AGENT_ICONS[event.agent] || 'smart_toy';

                        return (
                            <div key={i} className="px-4 py-3 border-b border-glass-border/50 hover:bg-white/[0.02] transition-colors">
                                <div className="flex items-start gap-3">
                                    {/* Agent icon */}
                                    <div className="mt-0.5 size-7 rounded-lg flex items-center justify-center shrink-0"
                                        style={{ backgroundColor: `${color}20`, color }}>
                                        <span className="material-symbols-outlined text-[16px]">{icon}</span>
                                    </div>

                                    {/* Content */}
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <span className="text-xs font-bold" style={{ color }}>{event.agent}</span>
                                            <span className="text-[10px] text-slate-500">{formatTime(event.timestamp)}</span>
                                        </div>
                                        <p className="text-xs text-slate-300 leading-relaxed">{formatEvent(event)}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
