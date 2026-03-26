const API_BASE = '/api';

export async function fetchVehicles(params?: Record<string, string>) {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    const res = await fetch(`${API_BASE}/vehicles${query}`);
    return res.json();
}

export async function fetchVehicle(vin: string) {
    const res = await fetch(`${API_BASE}/vehicles/${vin}`);
    return res.json();
}

export async function fetchAppointments(params?: Record<string, string>) {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    const res = await fetch(`${API_BASE}/appointments${query}`);
    return res.json();
}

export async function createAppointment(data: {
    vin: string;
    owner_name: string;
    model: string;
    service_center: string;
    type?: string;
    scheduled_date: string;
    scheduled_time: string;
    services?: string[];
    notes?: string;
}) {
    const res = await fetch(`${API_BASE}/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return res.json();
}

export async function fetchAlerts(params?: Record<string, string>) {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    const res = await fetch(`${API_BASE}/alerts${query}`);
    return res.json();
}

export async function acknowledgeAlert(alertId: string) {
    const res = await fetch(`${API_BASE}/alerts/${alertId}/acknowledge`, { method: 'PATCH' });
    return res.json();
}

export async function fetchInventory(params?: Record<string, string>) {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    const res = await fetch(`${API_BASE}/inventory${query}`);
    return res.json();
}

export async function fetchTechnicians(params?: Record<string, string>) {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    const res = await fetch(`${API_BASE}/technicians${query}`);
    return res.json();
}

export async function fetchFleetEvents(params?: Record<string, string>) {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    const res = await fetch(`${API_BASE}/fleet${query}`);
    return res.json();
}

export async function fetchFleetStats() {
    const res = await fetch(`${API_BASE}/fleet/stats`);
    return res.json();
}

export async function sendViraMessage(message: string, vin?: string, history?: any[]) {
    const res = await fetch(`${API_BASE}/vira/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, vin, history }),
    });
    return res.json();
}

export async function sendManualMessage(message: string, history?: any[]) {
    const res = await fetch(`${API_BASE}/manual/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history }),
    });
    return res.json();
}

export async function sendTechMessage(message: string, context?: any) {
    const res = await fetch(`${API_BASE}/tech/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, context }),
    });
    return res.json();
}

export async function sendTechFeedback(data: {
    appointment_id: string;
    rating: number;
    comment: string;
    context?: any;
}) {
    const res = await fetch(`${API_BASE}/tech/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return res.json();
}

export async function fetchTechFeedback() {
    const res = await fetch(`${API_BASE}/tech/feedback`);
    return res.json();
}

export async function resetDemo() {
    const res = await fetch(`${API_BASE}/reset-demo`, { method: 'POST' });
    return res.json();
}

export async function fetchLogisticsAnalytics() {
    const res = await fetch(`${API_BASE}/analytics/logistics`);
    return res.json();
}

export async function fetchMaintenanceAnalytics() {
    const res = await fetch(`${API_BASE}/analytics/maintenance`);
    return res.json();
}

export async function fetchTechPrediction(context: any) {
    const res = await fetch(`${API_BASE}/tech/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ context }),
    });
    return res.json();
}

export async function completeAppointment(appointmentId: string) {
    const res = await fetch(`${API_BASE}/appointments/${appointmentId}/complete`, {
        method: 'PATCH',
    });
    return res.json();
}

export async function submitFeedback(data: {
    vin: string;
    appointment_id: string;
    rating: number;
    comment: string;
    owner_name?: string;
}) {
    const res = await fetch(`${API_BASE}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return res.json();
}
