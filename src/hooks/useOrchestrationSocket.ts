import { useEffect, useRef, useState, useCallback } from 'react';

export interface OrchestrationEvent {
    id: string;
    type: string;
    agent: string;
    action: string;
    severity: string;
    timestamp: string;
    target?: string;
}

interface UseOrchestrationSocket {
    events: OrchestrationEvent[];
    activeAgents: Record<string, boolean>;
    isConnected: boolean;
}

const WS_URL = `ws://${window.location.hostname}:8000/ws`;
const MAX_EVENTS = 200;

export function useOrchestrationSocket(): UseOrchestrationSocket {
    const [events, setEvents] = useState<OrchestrationEvent[]>([]);
    const [activeAgents, setActiveAgents] = useState<Record<string, boolean>>({});
    const [isConnected, setIsConnected] = useState(false);
    const wsRef = useRef<WebSocket | null>(null);
    const reconnectTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
    const activeTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

    // Hydrate from REST on first load
    useEffect(() => {
        fetch(`http://${window.location.hostname}:8000/api/orchestration/log`)
            .then(res => res.json())
            .then((data: OrchestrationEvent[]) => {
                if (Array.isArray(data) && data.length > 0) {
                    setEvents(data.slice(0, MAX_EVENTS));
                }
            })
            .catch(() => { });
    }, []);

    const addEvent = useCallback((evt: OrchestrationEvent) => {
        setEvents(prev => [evt, ...prev].slice(0, MAX_EVENTS));

        // Light up the agent node
        const agentKey = (evt.agent || '').toUpperCase();
        if (agentKey) {
            setActiveAgents(prev => ({ ...prev, [agentKey]: true }));
            // Clear existing timer for this agent
            if (activeTimers.current[agentKey]) {
                clearTimeout(activeTimers.current[agentKey]);
            }
            activeTimers.current[agentKey] = setTimeout(() => {
                setActiveAgents(prev => ({ ...prev, [agentKey]: false }));
            }, 4000);
        }
    }, []);

    const connect = useCallback(() => {
        if (wsRef.current?.readyState === WebSocket.OPEN) return;

        const ws = new WebSocket(WS_URL);
        wsRef.current = ws;

        ws.onopen = () => setIsConnected(true);

        ws.onmessage = (msg) => {
            try {
                const data = JSON.parse(msg.data);
                if (data.type === 'orchestration_reset') {
                    // Reset Demo was hit — clear everything
                    setEvents([]);
                    setActiveAgents({});
                } else if (data.type === 'orchestration') {
                    const evt: OrchestrationEvent = {
                        id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                        type: data.type,
                        agent: data.agent || 'NEXUS',
                        action: data.action || '',
                        severity: data.severity || 'INFO',
                        timestamp: data.timestamp || new Date().toISOString(),
                        target: data.target,
                    };
                    addEvent(evt);
                }
            } catch { }
        };

        ws.onclose = () => {
            setIsConnected(false);
            reconnectTimer.current = setTimeout(connect, 3000);
        };

        ws.onerror = () => ws.close();
    }, [addEvent]);

    useEffect(() => {
        connect();
        return () => {
            wsRef.current?.close();
            if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
            Object.values(activeTimers.current).forEach(clearTimeout);
        };
    }, [connect]);

    return { events, activeAgents, isConnected };
}
