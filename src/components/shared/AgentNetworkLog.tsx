import { useEffect, useState, useRef, useCallback } from 'react';
import { ShieldAlert, Terminal, ServerCrash, Radio } from 'lucide-react';

interface LogMessage {
    id: string;
    timestamp: string;
    type: 'orchestration' | 'ueba_alert' | 'system';
    agent: string;
    action: string;
    severity?: 'INFO' | 'WARNING' | 'CRITICAL';
}

const API_BASE = 'http://localhost:8000';

export default function AgentNetworkLog() {
    const [logs, setLogs] = useState<LogMessage[]>([]);
    const [isUebaTriggered, setIsUebaTriggered] = useState(false);
    const [wsConnected, setWsConnected] = useState(false);
    const ws = useRef<WebSocket | null>(null);
    const logsEndRef = useRef<HTMLDivElement>(null);

    const addLog = useCallback((log: Omit<LogMessage, 'id' | 'timestamp'> & { timestamp?: string }) => {
        const newLog: LogMessage = {
            id: Math.random().toString(36).substring(7),
            timestamp: log.timestamp || new Date().toISOString(),
            type: log.type || 'orchestration',
            agent: log.agent || 'SYSTEM',
            action: log.action || 'Unknown action',
            severity: log.severity || 'INFO',
        };
        if (newLog.type === 'ueba_alert' && newLog.severity === 'CRITICAL') {
            setIsUebaTriggered(true);
            setTimeout(() => setIsUebaTriggered(false), 8000);
        }
        setLogs((prev) => [...prev.slice(-80), newLog]); // keep last 80
    }, []);

    useEffect(() => {
        // Only seed with startup log
        addLog({ type: 'system', agent: 'MASTER', action: 'Agent orchestration network initialized. Awaiting activity...' });

        // Connect WebSocket for REAL agent broadcasts
        const connectWs = () => {
            try {
                ws.current = new WebSocket('ws://localhost:8000/ws');
                ws.current.onopen = () => {
                    setWsConnected(true);
                    addLog({ type: 'system', agent: 'SENTINEL', action: 'WebSocket connected — monitoring all agent activity in real time.' });
                };
                ws.current.onclose = () => {
                    setWsConnected(false);
                    // Auto-reconnect after 3 seconds
                    setTimeout(connectWs, 3000);
                };
                ws.current.onerror = () => setWsConnected(false);
                ws.current.onmessage = (event) => {
                    try {
                        const data = JSON.parse(event.data);
                        addLog({
                            type: data.type || 'orchestration',
                            agent: data.agent || 'SYSTEM',
                            action: data.action || JSON.stringify(data.data || data),
                            severity: data.severity || 'INFO',
                            timestamp: data.timestamp,
                        });
                    } catch (err) {
                        console.error('Failed to parse WS message', err);
                    }
                };
            } catch {
                setWsConnected(false);
                setTimeout(connectWs, 3000);
            }
        };

        connectWs();

        return () => {
            ws.current?.close();
        };
    }, [addLog]);

    useEffect(() => {
        logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    const agentColor = (agent: string) => {
        switch (agent) {
            case 'MASTER': return 'text-primary';
            case 'VIRA': return 'text-purple-400';
            case 'ORACLE': return 'text-yellow-400';
            case 'CONCIERGE': return 'text-blue-400';
            case 'PRESCIENT': return 'text-emerald-400';
            case 'COMMANDER': return 'text-orange-400';
            case 'DISPATCH': return 'text-cyan-400';
            case 'GUARDIAN': return 'text-rose-400';
            case 'COGNOS': return 'text-indigo-400';
            case 'NEXUS': return 'text-amber-400';
            case 'SENTINEL': return 'text-red-400';
            case 'TECH_COPILOT': return 'text-lime-400';
            case 'MANUAL_RAG': return 'text-teal-400';
            case 'FEEDBACK': return 'text-pink-400';
            case 'LOOP': return 'text-fuchsia-400';
            default: return 'text-slate-400';
        }
    };

    return (
        <div className="flex flex-col h-full w-full bg-[#0a0c10] border border-glass-border rounded-xl overflow-hidden relative font-mono">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-glass-border shrink-0">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-slate-400" />
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Live Agent Network</span>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                        <span className="relative flex h-2 w-2">
                            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${wsConnected ? 'bg-emerald-400' : 'bg-red-400'}`}></span>
                            <span className={`relative inline-flex rounded-full h-2 w-2 ${wsConnected ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                        </span>
                        <span className={`text-[10px] font-bold ${wsConnected ? 'text-emerald-400' : 'text-red-400'}`}>
                            {wsConnected ? 'WS LIVE' : 'RECONNECTING...'}
                        </span>
                    </div>
                    <span className="text-[10px] text-slate-500">{logs.length} events</span>
                </div>
            </div>

            {/* UEBA CRITICAL OVERLAY */}
            {isUebaTriggered && (
                <div className="absolute inset-x-0 top-10 bottom-0 z-50 bg-red-950/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mb-4 animate-pulse">
                        <ShieldAlert className="w-8 h-8 text-red-500" />
                    </div>
                    <h2 className="text-xl font-bold text-red-500 tracking-widest mb-2 uppercase">UEBA Anomaly Detected</h2>
                    <p className="text-xs text-red-200/80 mb-6 max-w-xs">
                        SENTINEL Middleware blocked unauthorized data access by agent <span className="font-bold text-white">CONCIERGE</span>. Baseline behavioral rules violated.
                    </p>
                    <div className="bg-black/50 border border-red-500/30 font-mono text-[10px] text-red-400 p-3 rounded w-full text-left">
                        {'> HTTP 403 Forbidden'}
                        <br />
                        {'> Target: /api/fleet/telemetry'}
                        <br />
                        {'> Action: BLOCKED_BY_SENTINEL'}
                    </div>
                </div>
            )}

            {/* Terminal Lines */}
            <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
                {logs.map((log) => (
                    <div key={log.id} className="text-[11px] flex gap-2 leading-relaxed">
                        <span className="text-slate-600 shrink-0">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                        <span className={`font-bold shrink-0 w-28 truncate ${agentColor(log.agent)}`}>
                            {log.agent}
                        </span>
                        <span className={`${log.type === 'ueba_alert' ? 'text-red-400 font-bold bg-red-500/10 px-1 rounded' :
                                log.severity === 'CRITICAL' ? 'text-red-400' :
                                    log.severity === 'WARNING' ? 'text-yellow-400' : 'text-slate-300'
                            }`}>
                            {log.action}
                        </span>
                    </div>
                ))}
                <div ref={logsEndRef} />
            </div>

            {/* Demo Controls */}
            <div className="p-2 border-t border-glass-border bg-slate-900 flex gap-2 shrink-0">
                <button
                    onClick={() => {
                        fetch(`${API_BASE}/api/demo/ueba`, { method: 'POST' }).catch(() => { });
                        // Also trigger locally for instant feedback
                        addLog({ type: 'ueba_alert', agent: 'CONCIERGE', action: 'Attempted unauthorized access to scope: /api/fleet/telemetry', severity: 'CRITICAL' });
                    }}
                    className="flex-1 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-400 text-[10px] py-1.5 rounded font-bold transition-colors flex justify-center items-center gap-1.5 cursor-pointer"
                >
                    <ServerCrash className="w-3 h-3" />
                    Trigger UEBA Alert
                </button>
            </div>
        </div>
    );
}
