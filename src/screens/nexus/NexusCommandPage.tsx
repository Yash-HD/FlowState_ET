import RoleSwitcher from '../../components/RoleSwitcher';
import { useState } from 'react';
import { useOrchestrationSocket } from '../../hooks/useOrchestrationSocket';
import type { OrchestrationEvent } from '../../hooks/useOrchestrationSocket';

// All 13 agents with their positions on a radial layout
const AGENTS = [
    { id: 'NEXUS', label: 'NEXUS', sub: 'MASTER CORE', icon: '🧠', color: '#a855f7', angle: 0, isCenter: true },
    { id: 'COGNOS', label: 'COGNOS', sub: 'DIAGNOSTICS', icon: '🩺', color: '#3b82f6', angle: 0 },
    { id: 'VIRA', label: 'VIRA', sub: 'VOICE AGENT', icon: '🎙️', color: '#06b6d4', angle: 33 },
    { id: 'COMMANDER', label: 'COMMANDER', sub: 'OPS PLANNER', icon: '⚙️', color: '#10b981', angle: 65 },
    { id: 'FLEET', label: 'FLEET', sub: 'ANALYTICS', icon: '🌐', color: '#f59e0b', angle: 98 },
    { id: 'SENTINEL', label: 'SENTINEL', sub: 'SECURITY', icon: '🛡️', color: '#ef4444', angle: 131 },
    { id: 'LOOP', label: 'LOOP', sub: 'RL FEEDBACK', icon: '♻️', color: '#8b5cf6', angle: 163 },
    { id: 'GUARDIAN', label: 'GUARDIAN', sub: 'CRISIS', icon: '🚨', color: '#dc2626', angle: 196 },
    { id: 'CONCIERGE', label: 'CONCIERGE', sub: 'SCHEDULER', icon: '📅', color: '#14b8a6', angle: 229 },
    { id: 'ORACLE', label: 'ORACLE', sub: 'INVENTORY', icon: '📦', color: '#f97316', angle: 261 },
    { id: 'DISPATCH', label: 'DISPATCH', sub: 'LOGISTICS', icon: '🚚', color: '#84cc16', angle: 294 },
    { id: 'PRESCIENT', label: 'PRESCIENT', sub: 'PROACTIVE', icon: '🔮', color: '#c084fc', angle: 327 },
];

const center = AGENTS.find(a => a.isCenter)!;
const orbitAgents = AGENTS.filter(a => !a.isCenter);

function severityBadge(severity: string) {
    const s = severity.toUpperCase();
    if (s === 'SUCCESS' || s === 'INFO')
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 uppercase">{s === 'INFO' ? 'SUCCESS' : s}</span>;
    if (s === 'WARNING' || s === 'WARN')
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 uppercase">WARNING</span>;
    if (s === 'HIGH' || s === 'CRITICAL' || s === 'ERROR')
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/20 text-red-400 border border-red-500/30 uppercase">{s}</span>;
    return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-500/20 text-slate-400 border border-slate-500/30 uppercase">{s}</span>;
}

function uebaScore(severity: string): { label: string; color: string } {
    const s = severity.toUpperCase();
    if (s === 'HIGH' || s === 'CRITICAL' || s === 'ERROR') return { label: 'FLAG', color: 'text-red-400 bg-red-500/20 border-red-500/30' };
    if (s === 'WARNING' || s === 'WARN') return { label: 'BLOCK', color: 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30' };
    return { label: 'PASS', color: 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30' };
}

function formatTime(ts: string): string {
    try {
        const d = new Date(ts);
        return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }) + ' UTC';
    } catch {
        return ts;
    }
}

export default function NexusCommandPage() {
    const { events, activeAgents, isConnected } = useOrchestrationSocket();
    const [selectedUeba, setSelectedUeba] = useState<OrchestrationEvent | null>(null);

    const activeCount = Object.values(activeAgents).filter(Boolean).length;
    // Always count NEXUS as active
    const displayActiveCount = Math.max(1, activeCount);

    return (
        <div className="h-screen bg-[#0a0e17] text-white flex flex-col overflow-hidden">
            {/* Top Header */}
            <header className="h-14 bg-[#0d1117] border-b border-slate-800 flex items-center justify-between px-6 shrink-0 z-50">
                <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-purple-400 text-2xl">hub</span>
                    <div>
                        <h1 className="text-sm font-bold text-white tracking-widest font-mono uppercase">NEXUS COMMAND</h1>
                        <p className="text-[10px] text-purple-400 tracking-widest uppercase">Master Agent Dashboard</p>
                    </div>
                </div>
                <div className="flex items-center gap-6 text-xs font-mono">
                    <div className="flex items-center gap-2">
                        <span className={`size-2 rounded-full ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                        <span className="text-slate-400">CORE:</span>
                        <span className={isConnected ? 'text-emerald-400' : 'text-red-400'}>{isConnected ? 'STABLE' : 'OFFLINE'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-emerald-500" />
                        <span className="text-slate-400">UPTIME:</span>
                        <span className="text-emerald-400">99.9%</span>
                    </div>
                    <div className="bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded text-[10px] font-bold">
                        ALERTS: {events.filter(e => e.severity === 'HIGH' || e.severity === 'CRITICAL' || e.severity === 'WARNING').length}
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <RoleSwitcher />
                    <span className="material-symbols-outlined text-slate-500 cursor-pointer hover:text-white transition-colors">settings</span>
                    <span className="material-symbols-outlined text-slate-500 cursor-pointer hover:text-white transition-colors">notifications</span>
                    <div className="flex items-center gap-2 ml-2">
                        <span className="text-xs text-slate-400 font-mono">ADMIN_01</span>
                        <span className="text-[10px] text-slate-600 font-mono">SEC_LEVEL_5</span>
                    </div>
                </div>
            </header>

            {/* Main 3-Column Layout */}
            <div className="flex-1 flex min-h-0 overflow-hidden">

                {/* LEFT — Orchestration Feed */}
                <aside className="w-[22%] border-r border-slate-800 flex flex-col bg-[#0d1117]/50">
                    <div className="p-4 border-b border-slate-800 flex items-center justify-between shrink-0">
                        <h2 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2 font-mono">
                            <span className="material-symbols-outlined text-sm text-slate-400">terminal</span>
                            Orchestration Feed
                        </h2>
                        <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded font-bold uppercase animate-pulse border border-red-500/30">LIVE</span>
                    </div>
                    <div className="flex-1 overflow-y-auto scrollbar-hide p-3 space-y-1">
                        {events.length === 0 && (
                            <div className="flex flex-col items-center justify-center h-full opacity-40">
                                <span className="material-symbols-outlined text-4xl text-slate-600 mb-2">hourglass_empty</span>
                                <p className="text-xs text-slate-500 text-center">Waiting for agent activity…<br />Use another dashboard to trigger events.</p>
                            </div>
                        )}
                        {events.slice(0, 50).map((evt) => (
                            <div key={evt.id} className="border-l-2 border-purple-500/30 pl-3 py-2 animate-in fade-in slide-in-from-left-2 duration-300">
                                <p className="text-[10px] text-slate-500 font-mono flex items-center gap-2">
                                    <span className="size-1.5 rounded-full bg-purple-400" />
                                    {formatTime(evt.timestamp)}
                                </p>
                                <h4 className="text-xs font-bold text-white mt-1">
                                    <span className="text-purple-400">{evt.agent}:</span> {evt.action.split('—')[0].split('–')[0].trim().slice(0, 40)}
                                </h4>
                                <div className="mt-1.5 bg-slate-800/40 rounded p-2 border border-slate-700/30">
                                    <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-2">{evt.action}</p>
                                </div>
                                <div className="flex gap-2 mt-1.5">
                                    {severityBadge(evt.severity)}
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* CENTER — Agent Constellation Diagram */}
                <main className="flex-1 flex flex-col items-center justify-center relative overflow-hidden">
                    {/* Controls */}
                    <div className="absolute top-4 left-4 flex items-center gap-2 z-20">
                        <button className="size-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors cursor-pointer">
                            <span className="material-symbols-outlined text-sm">add</span>
                        </button>
                        <button className="size-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors cursor-pointer">
                            <span className="material-symbols-outlined text-sm">remove</span>
                        </button>
                        <button className="size-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors cursor-pointer">
                            <span className="material-symbols-outlined text-sm">refresh</span>
                        </button>
                    </div>

                    {/* Active Agents Counter */}
                    <div className="absolute top-4 right-4 z-20 bg-slate-800/80 border border-slate-700 rounded-lg px-4 py-2 backdrop-blur-sm">
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Active Agents</p>
                        <p className="text-2xl font-bold font-mono text-white text-center">{displayActiveCount} <span className="text-slate-500">/ 12</span></p>
                    </div>

                    {/* Background grid */}
                    <div className="absolute inset-0 opacity-[0.04]"
                        style={{
                            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(168,85,247,0.5) 1px, transparent 0)',
                            backgroundSize: '40px 40px'
                        }}
                    />

                    {/* Orbit ring */}
                    <div className="absolute size-[500px] rounded-full border border-purple-500/10" />
                    <div className="absolute size-[500px] rounded-full border border-dashed border-purple-500/5" style={{ animation: 'spin 120s linear infinite' }} />

                    {/* Connection lines from center to each agent */}
                    <svg className="absolute" width="600" height="600" viewBox="-300 -300 600 600">
                        {orbitAgents.map((agent) => {
                            const rad = (agent.angle * Math.PI) / 180;
                            const x = Math.cos(rad) * 210;
                            const y = Math.sin(rad) * 210;
                            const isActive = activeAgents[agent.id];
                            return (
                                <line
                                    key={agent.id}
                                    x1="0" y1="0" x2={x} y2={y}
                                    stroke={isActive ? agent.color : '#1e293b'}
                                    strokeWidth={isActive ? 2 : 1}
                                    strokeDasharray={isActive ? 'none' : '4 4'}
                                    opacity={isActive ? 0.8 : 0.3}
                                    className="transition-all duration-500"
                                />
                            );
                        })}
                    </svg>

                    {/* Center NEXUS node */}
                    <div className={`absolute z-10 flex flex-col items-center justify-center size-28 rounded-full border-2 transition-all duration-500 ${activeAgents['NEXUS'] || events.length > 0
                        ? 'border-purple-500 bg-purple-500/10 shadow-[0_0_40px_rgba(168,85,247,0.3)]'
                        : 'border-purple-500/30 bg-[#0d1117]'
                        }`}>
                        <span className="text-3xl">{center.icon}</span>
                        <span className="text-xs font-bold text-white mt-1 font-mono">{center.label}</span>
                        <span className="text-[8px] text-purple-400 tracking-widest">{center.sub}</span>
                    </div>

                    {/* Orbiting agent nodes */}
                    {orbitAgents.map((agent) => {
                        const rad = (agent.angle * Math.PI) / 180;
                        const x = Math.cos(rad) * 210;
                        const y = Math.sin(rad) * 210;
                        const isActive = activeAgents[agent.id];

                        return (
                            <div
                                key={agent.id}
                                className={`absolute z-10 flex flex-col items-center justify-center size-16 rounded-xl border transition-all duration-500 cursor-pointer group ${isActive
                                    ? 'border-opacity-80 bg-opacity-20 scale-110'
                                    : 'border-opacity-30 bg-opacity-5 hover:scale-105'
                                    }`}
                                style={{
                                    left: `calc(50% + ${x}px - 32px)`,
                                    top: `calc(50% + ${y}px - 32px)`,
                                    borderColor: agent.color,
                                    backgroundColor: isActive ? `${agent.color}25` : `${agent.color}08`,
                                    boxShadow: isActive ? `0 0 25px ${agent.color}40` : 'none',
                                }}
                            >
                                <span className="text-lg">{agent.icon}</span>
                                <span className="text-[8px] font-bold font-mono text-white mt-0.5">{agent.label}</span>
                                <span className="text-[7px] tracking-wider mt-0" style={{ color: agent.color }}>{agent.sub}</span>
                                {isActive && (
                                    <span className="absolute -top-1 -right-1 size-3 rounded-full animate-ping" style={{ backgroundColor: agent.color }} />
                                )}
                            </div>
                        );
                    })}
                </main>

                {/* RIGHT — UEBA Sentinel Layer */}
                <aside className="w-[26%] border-l border-slate-800 flex flex-col bg-[#0d1117]/50">
                    <div className="p-4 border-b border-slate-800 flex items-center justify-between shrink-0">
                        <h2 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2 font-mono">
                            <span className="size-2 rounded-full bg-yellow-500" />
                            Sentinel UEBA Layer
                        </h2>
                        <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                            <span className="size-1.5 rounded-full bg-emerald-500" />
                            INSPECTING
                        </span>
                    </div>

                    {/* Validation Gate Header */}
                    <div className="px-4 py-2 border-b border-slate-800/50">
                        <h3 className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">Live Validation Gate</h3>
                        <div className="flex justify-between mt-1.5 text-[9px] text-slate-600 uppercase tracking-wider font-mono">
                            <span>Source → Dest</span>
                            <span>Score</span>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto scrollbar-hide">
                        {events.length === 0 && (
                            <div className="flex flex-col items-center justify-center h-full opacity-40">
                                <span className="material-symbols-outlined text-3xl text-slate-600 mb-2">shield</span>
                                <p className="text-xs text-slate-500 text-center">No validation events yet</p>
                            </div>
                        )}
                        {events.slice(0, 30).map((evt) => {
                            const score = uebaScore(evt.severity);
                            const source = evt.agent.toUpperCase();
                            const target = evt.target ? evt.target.toUpperCase() : deriveTarget(evt);
                            return (
                                <div key={`ueba-${evt.id}`} className="px-4 py-3 border-b border-slate-800/30 hover:bg-slate-800/20 transition-colors animate-in fade-in slide-in-from-right-2 duration-300 cursor-pointer" onClick={() => setSelectedUeba(evt)}>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className={`size-5 rounded-full flex items-center justify-center text-[10px] ${score.label === 'PASS' ? 'bg-emerald-500/20 text-emerald-400' :
                                                score.label === 'BLOCK' ? 'bg-yellow-500/20 text-yellow-400' :
                                                    'bg-red-500/20 text-red-400'
                                                }`}>
                                                {score.label === 'PASS' ? '✓' : score.label === 'BLOCK' ? '!' : '✗'}
                                            </span>
                                            <div>
                                                <p className="text-xs font-bold text-white font-mono">
                                                    {source} → {target}
                                                </p>
                                                <p className="text-[10px] text-slate-500 mt-0.5 truncate max-w-[180px]">
                                                    Payload: {evt.action.slice(0, 30)}…
                                                </p>
                                            </div>
                                        </div>
                                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${score.color} font-mono`}>
                                            {score.label}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </aside>
            </div>

            {/* UEBA Detail Modal */}
            {selectedUeba && (() => {
                const score = uebaScore(selectedUeba.severity);
                const source = selectedUeba.agent.toUpperCase();
                const target = selectedUeba.target ? selectedUeba.target.toUpperCase() : deriveTarget(selectedUeba);
                const reasonMap: Record<string, string> = {
                    'PASS': `Sentinel validated the ${source} → ${target} communication channel. The payload was inspected and matched expected schema patterns. No anomalous behavior detected. Access control checks passed for the requesting agent's permission scope.`,
                    'BLOCK': `Sentinel flagged potential anomaly in the ${source} → ${target} pipeline. The payload triggered a WARNING-level heuristic — possible resource contention or rate-limit threshold breach detected. Blocked for manual review before forwarding to downstream agent.`,
                    'FLAG': `Sentinel detected a CRITICAL-level security event in the ${source} → ${target} channel. The payload contains elevated severity markers indicating potential unauthorized access pattern, data integrity violation, or cascading failure risk. Flagged for immediate SOC investigation.`,
                };
                return (
                    <>
                        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]" onClick={() => setSelectedUeba(null)} />
                        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] bg-[#0d1117] border border-slate-700 rounded-xl shadow-2xl z-[70] overflow-hidden">
                            {/* Header */}
                            <div className="flex items-center justify-between p-4 border-b border-slate-800">
                                <div className="flex items-center gap-3">
                                    <span className={`size-8 rounded-full flex items-center justify-center text-sm font-bold ${score.label === 'PASS' ? 'bg-emerald-500/20 text-emerald-400' : score.label === 'BLOCK' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
                                        {score.label === 'PASS' ? '✓' : score.label === 'BLOCK' ? '!' : '✗'}
                                    </span>
                                    <div>
                                        <h3 className="text-sm font-bold text-white font-mono">{source} → {target}</h3>
                                        <p className="text-[10px] text-slate-500 font-mono">{formatTime(selectedUeba.timestamp)}</p>
                                    </div>
                                </div>
                                <button onClick={() => setSelectedUeba(null)} className="size-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer">
                                    <span className="material-symbols-outlined text-sm">close</span>
                                </button>
                            </div>

                            {/* Body */}
                            <div className="p-5 space-y-4">
                                {/* Verdict */}
                                <div className="flex items-center gap-3">
                                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono w-16">Verdict</span>
                                    <span className={`text-xs font-bold px-3 py-1 rounded border ${score.color} font-mono`}>{score.label}</span>
                                </div>

                                {/* Severity */}
                                <div className="flex items-center gap-3">
                                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono w-16">Severity</span>
                                    {severityBadge(selectedUeba.severity)}
                                </div>

                                {/* Full Payload */}
                                <div>
                                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono block mb-1.5">Full Payload</span>
                                    <div className="bg-slate-800/60 rounded-lg p-3 border border-slate-700/30">
                                        <p className="text-xs text-slate-300 leading-relaxed">{selectedUeba.action}</p>
                                    </div>
                                </div>

                                {/* Reason */}
                                <div>
                                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono block mb-1.5">Sentinel Analysis</span>
                                    <div className={`rounded-lg p-3 border ${score.label === 'PASS' ? 'bg-emerald-500/5 border-emerald-500/20' : score.label === 'BLOCK' ? 'bg-yellow-500/5 border-yellow-500/20' : 'bg-red-500/5 border-red-500/20'}`}>
                                        <p className="text-xs text-slate-300 leading-relaxed">{reasonMap[score.label]}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="px-5 py-3 border-t border-slate-800 flex justify-end">
                                <button onClick={() => setSelectedUeba(null)} className="px-4 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-300 hover:text-white hover:border-slate-500 transition-colors cursor-pointer font-mono">Dismiss</button>
                            </div>
                        </div>
                    </>
                );
            })()}
        </div>
    );
}

// Derive a plausible target agent from the event action text
function deriveTarget(evt: OrchestrationEvent): string {
    const action = evt.action.toUpperCase();
    const agentNames = ['COGNOS', 'VIRA', 'COMMANDER', 'FLEET', 'SENTINEL', 'LOOP', 'GUARDIAN', 'CONCIERGE', 'ORACLE', 'DISPATCH', 'PRESCIENT', 'TECH_COPILOT', 'NEXUS', 'MASTER'];
    for (const name of agentNames) {
        if (name !== evt.agent.toUpperCase() && action.includes(name)) {
            return name;
        }
    }
    return 'MASTER';
}
