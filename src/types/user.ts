export type UserRole = 'owner' | 'service_manager' | 'manufacturer' | 'nexus_admin';

export interface AppUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
    metadata: Record<string, string>;
}

// Demo users for each role
export const DEMO_USERS: Record<UserRole, AppUser> = {
    owner: {
        id: 'demo-owner-001',
        name: 'Rahul Sharma',
        email: 'rahul@example.com',
        role: 'owner',
        metadata: { vin: 'VIN001MAHXUV700A', vehicle: 'XUV700' }
    },
    service_manager: {
        id: 'demo-service-001',
        name: 'Priya Patel',
        email: 'priya@autocare.com',
        role: 'service_manager',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdhZ4mxo8pE_VRqsjj4mTPZiKEK0nzGOL1M7d43gvntQwaOaLKwsb2nJY2kZYJmLpMi6LshT9WUAx0a2opzntaotX4vTOpyvGXRmctpsPXJFFDkgkgicrAQOsD7pahGLu9nNagFyTJ16vlFP896cIulyCwBUoIfLhjLStPJbTRkEU-deQGoknOjZTcOBQz-UYe23NHbtuPwrsXSOSp_j2BFd-hDjeLGiGMrH5bcaqAbxsDtnydv3gW7y03ncCge_UUyFUuHB5VZ9Q',
        metadata: { center: 'AutoCare Delhi', region: 'North' }
    },
    manufacturer: {
        id: 'demo-mfg-001',
        name: 'Arjun Vikram',
        email: 'arjun@prognos.ai',
        role: 'manufacturer',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCksScVVQUyxcH3D2ageuyZezlG5Y6YyFdkrusyzcOs3pUj9dljrqgotChlzWNJFDLgn1XUAKp6gcbb-L9qcgDztU88vzyPKT6U9Ltg3IXaVPzVpvzL-G5i_ouddz1WJyL_n2iuiLf6aqOiufJDmCHQs2zn-ERxhOsllAEbHbHMvMcFvXq7s1qLW-spIxiuMbxCC8drGlnIfTr5r6_kHcTMaHoceQH8rz7wiI6DbY1iMo3kNyGpbuMcQVNNn3jVzbFIBKsbieYTJIw',
        metadata: { title: 'Quality Lead', division: 'Fleet Intelligence' }
    },
    nexus_admin: {
        id: 'demo-nexus-001',
        name: 'NEXUS Admin',
        email: 'nexus@prognos.ai',
        role: 'nexus_admin',
        metadata: { clearance: 'SEC_LEVEL_5', division: 'Master Orchestration' }
    }
};

export const ROLE_CONFIG: Record<UserRole, { label: string; desc: string; icon: string; path: string; color: string }> = {
    owner: {
        label: 'Vehicle Owner',
        desc: 'VIRA Co-Pilot — AI-powered vehicle assistant',
        icon: 'directions_car',
        path: '/owner',
        color: '#0d7ff2'
    },
    service_manager: {
        label: 'Service Center',
        desc: 'Ops Commander — Intelligent service orchestration',
        icon: 'build',
        path: '/service',
        color: '#10b981'
    },
    manufacturer: {
        label: 'Manufacturer',
        desc: 'Fleet Intelligence — Predictive quality analytics',
        icon: 'factory',
        path: '/manufacturer',
        color: '#f59e0b'
    },
    nexus_admin: {
        label: 'NEXUS Command',
        desc: 'Master Agent — Real-time orchestration control',
        icon: 'hub',
        path: '/nexus',
        color: '#a855f7'
    }
};
