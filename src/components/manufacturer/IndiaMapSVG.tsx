/**
 * High-fidelity SVG India Map for Fleet Intelligence Overview.
 * Uses geographically accurate state outlines rendered as filled paths
 * with regional health overlays and critical cluster callout cards.
 */
interface IndiaMapProps {
    regions?: Record<string, { count: number; avg_health: number }>;
    events?: any[];
}

export default function IndiaMapSVG({ regions, events = [] }: IndiaMapProps) {
    const getHealthColor = (health: number) => {
        if (health < 60) return { fill: '#ef4444', glow: 'rgba(239,68,68,0.5)', label: 'Critical' };
        if (health < 80) return { fill: '#f59e0b', glow: 'rgba(245,158,11,0.5)', label: 'Warning' };
        return { fill: '#10b981', glow: 'rgba(16,185,129,0.5)', label: 'Healthy' };
    };

    const criticalEvent = events.find(e => e.severity === 'critical');

    // State paths grouped by region for health coloring
    // Coordinates based on a simplified but recognizable India map (viewBox 0 0 600 720)
    const states = {
        // NORTH REGION
        north: [
            // Jammu & Kashmir
            { id: 'jk', d: 'M210,40 L230,30 250,25 270,30 285,40 295,55 290,70 280,80 265,85 250,90 235,85 220,75 210,60Z' },
            // Himachal Pradesh
            { id: 'hp', d: 'M265,85 L280,80 290,90 285,105 270,110 255,105 250,95Z' },
            // Punjab & Haryana
            { id: 'pb', d: 'M220,90 L250,90 255,105 260,120 255,140 240,150 225,145 210,130 205,115 210,100Z' },
            // Uttarakhand
            { id: 'uk', d: 'M270,110 L285,105 300,110 310,120 305,135 290,140 275,135 265,125Z' },
            // Delhi region
            { id: 'dl', d: 'M245,142 L255,140 258,148 252,155 243,150Z' },
        ],
        // WEST REGION
        west: [
            // Rajasthan
            { id: 'rj', d: 'M140,140 L170,130 205,135 225,145 240,160 245,185 240,210 225,230 200,245 170,250 145,240 130,215 125,190 130,165Z' },
            // Gujarat
            { id: 'gj', d: 'M100,250 L130,240 145,245 160,255 165,275 155,295 140,310 120,320 100,315 85,300 80,280 85,265Z' },
            // Maharashtra
            { id: 'mh', d: 'M140,315 L165,300 185,305 210,310 240,315 270,320 285,335 280,360 265,380 240,395 215,400 190,395 165,385 145,370 135,350 130,330Z' },
            // Goa
            { id: 'ga', d: 'M165,395 L175,390 185,398 180,410 168,408Z' },
        ],
        // SOUTH REGION
        south: [
            // Karnataka
            { id: 'ka', d: 'M165,405 L190,395 215,400 240,405 260,415 265,440 255,465 240,480 220,490 200,485 180,470 165,450 160,430Z' },
            // Kerala
            { id: 'kl', d: 'M185,490 L200,488 210,500 215,520 210,545 200,565 185,575 175,560 170,535 175,510Z' },
            // Tamil Nadu
            { id: 'tn', d: 'M220,490 L245,485 265,490 280,505 285,525 275,550 260,570 240,580 220,575 205,560 210,535 215,510Z' },
            // Andhra Pradesh + Telangana
            { id: 'ap', d: 'M240,395 L265,385 290,390 315,400 335,415 340,440 330,465 310,480 285,490 260,485 240,475 235,450 235,425Z' },
            // Pondicherry (tiny)
            { id: 'py', d: 'M280,520 L287,518 290,525 284,528Z' },
        ],
        // EAST REGION
        east: [
            // Uttar Pradesh
            { id: 'up', d: 'M255,150 L275,140 305,135 330,140 355,150 370,165 375,185 365,205 345,215 320,220 295,215 270,210 255,195 248,175Z' },
            // Bihar
            { id: 'br', d: 'M370,195 L390,185 410,190 425,200 430,215 420,230 400,238 380,235 365,225 360,210Z' },
            // Jharkhand
            { id: 'jh', d: 'M365,230 L385,238 405,245 415,260 408,280 390,290 370,285 355,270 350,250Z' },
            // West Bengal
            { id: 'wb', d: 'M420,230 L440,225 455,235 462,255 458,280 448,300 432,310 418,305 408,288 410,265 415,245Z' },
            // Odisha
            { id: 'od', d: 'M340,300 L365,290 390,295 410,305 420,320 415,345 398,360 375,370 350,365 330,350 325,330 330,315Z' },
            // Madhya Pradesh
            { id: 'mp', d: 'M210,245 L240,240 270,245 300,255 330,265 345,280 340,300 325,315 300,325 270,330 240,325 215,315 200,300 195,275Z' },
            // Chhattisgarh
            { id: 'cg', d: 'M330,320 L350,315 370,325 380,345 375,370 355,385 335,390 315,380 305,360 310,340Z' },
            // Northeast (Assam, Meghalaya, etc. simplified)
            { id: 'ne', d: 'M460,200 L480,190 505,195 520,205 530,220 525,240 510,250 490,248 475,240 465,225Z' },
        ],
    };

    const regionFillAlpha: Record<string, string> = {
        north: '0.08',
        west: '0.06',
        south: '0.06',
        east: '0.07',
    };

    return (
        <div className="absolute inset-0 bg-[#070b12]">
            {/* Background grid */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(148,163,184,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.5) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                }}
            />

            {/* SVG Map */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden"
                style={{ padding: '56px 16px 72px 16px' }}>
                <svg
                    viewBox="60 10 510 600"
                    className="h-full w-auto max-w-full"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="xMidYMid meet"
                >
                    <defs>
                        <filter id="stateGlow" x="-5%" y="-5%" width="110%" height="110%">
                            <feGaussianBlur stdDeviation="2" result="blur" />
                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                        <filter id="dotGlowR" x="-300%" y="-300%" width="700%" height="700%">
                            <feGaussianBlur stdDeviation="10" />
                        </filter>
                        <filter id="dotGlowY" x="-300%" y="-300%" width="700%" height="700%">
                            <feGaussianBlur stdDeviation="10" />
                        </filter>
                        <filter id="dotGlowG" x="-300%" y="-300%" width="700%" height="700%">
                            <feGaussianBlur stdDeviation="10" />
                        </filter>
                    </defs>

                    {/* Render all states as filled paths with visible borders */}
                    {Object.entries(states).map(([regionKey, statePaths]) => {
                        // Check if we have health data for this region
                        const regionName = regionKey.charAt(0).toUpperCase() + regionKey.slice(1);
                        const regionData = regions?.[regionName];
                        const healthColor = regionData ? getHealthColor(regionData.avg_health) : null;

                        return (
                            <g key={regionKey}>
                                {statePaths.map((state) => (
                                    <path
                                        key={state.id}
                                        d={state.d}
                                        fill={healthColor
                                            ? `${healthColor.fill}${regionFillAlpha[regionKey] === '0.08' ? '14' : '10'}`
                                            : `rgba(148,163,184,${regionFillAlpha[regionKey]})`
                                        }
                                        stroke="rgba(148,163,184,0.25)"
                                        strokeWidth="0.8"
                                        className="transition-opacity duration-500"
                                    />
                                ))}
                            </g>
                        );
                    })}

                    {/* Outer coastline emphasis — draw all states again with a stronger border for the outer shape */}
                    <path
                        d={`
                            M210,40 L230,30 250,25 270,30 285,40 295,55 290,70 285,105 300,110 310,120 330,140 355,150 370,165 
                            390,185 410,190 425,200 440,225 455,235 462,255 
                            480,190 505,195 520,205 530,220 525,240 510,250 490,248 475,240 465,225
                            458,280 448,300 432,310 420,320 415,345 398,360 375,370 355,385 335,390 315,400 335,415 340,440 330,465 310,480 
                            285,490 280,505 285,525 275,550 260,570 240,580 220,575 205,560 210,545 200,565 185,575 175,560 170,535 175,510 
                            180,470 165,450 160,430 165,405 145,370 135,350 130,330 120,320 100,315 85,300 80,280 85,265 100,250
                            125,190 130,165 140,140 170,130 205,135 210,100 210,60Z
                        `}
                        fill="none"
                        stroke="rgba(148,163,184,0.15)"
                        strokeWidth="1.5"
                        filter="url(#stateGlow)"
                    />

                    {/* City markers */}
                    {[
                        { name: 'New Delhi', x: 250, y: 155, major: true },
                        { name: 'Mumbai', x: 160, y: 355, major: true },
                        { name: 'Kolkata', x: 438, y: 268, major: true },
                        { name: 'Chennai', x: 265, y: 530, major: true },
                        { name: 'Bengaluru', x: 230, y: 475, major: false },
                        { name: 'Hyderabad', x: 285, y: 430, major: false },
                        { name: 'Pune', x: 180, y: 370, major: false },
                        { name: 'Jaipur', x: 200, y: 185, major: false },
                        { name: 'Ahmedabad', x: 130, y: 280, major: false },
                        { name: 'Lucknow', x: 325, y: 195, major: false },
                        { name: 'Chandigarh', x: 245, y: 115, major: false },
                        { name: 'Bhopal', x: 270, y: 290, major: false },
                    ].map((city) => (
                        <g key={city.name}>
                            <circle cx={city.x} cy={city.y} r={city.major ? 3 : 2}
                                fill={city.major ? 'rgba(203,213,225,0.6)' : 'rgba(148,163,184,0.35)'}
                                stroke="rgba(203,213,225,0.2)"
                                strokeWidth="0.5"
                            />
                            <text x={city.x + (city.major ? 8 : 6)} y={city.y + 4}
                                fill={city.major ? 'rgba(203,213,225,0.5)' : 'rgba(148,163,184,0.25)'}
                                fontSize={city.major ? 11 : 9}
                                fontFamily="system-ui, sans-serif"
                                fontWeight={city.major ? '500' : '400'}
                            >{city.name}</text>
                        </g>
                    ))}

                    {/* Regional health markers */}
                    {regions && Object.entries(regions).map(([region, data]) => {
                        const markerPositions: Record<string, { x: number; y: number }> = {
                            North: { x: 260, y: 120 },
                            West: { x: 155, y: 310 },
                            South: { x: 235, y: 510 },
                            East: { x: 385, y: 270 },
                        };
                        const pos = markerPositions[region];
                        if (!pos) return null;
                        const colors = getHealthColor(data.avg_health);

                        return (
                            <g key={region}>
                                {/* Glow aura */}
                                <circle cx={pos.x} cy={pos.y} r="20" fill={colors.fill} opacity="0.15"
                                    filter={data.avg_health < 60 ? 'url(#dotGlowR)' : data.avg_health < 80 ? 'url(#dotGlowY)' : 'url(#dotGlowG)'} />
                                {/* Pulse ring */}
                                <circle cx={pos.x} cy={pos.y} r="14" fill="none" stroke={colors.fill} strokeWidth="1" opacity="0.4">
                                    <animate attributeName="r" values="14;26;14" dur="2.5s" repeatCount="indefinite" />
                                    <animate attributeName="opacity" values="0.5;0;0.5" dur="2.5s" repeatCount="indefinite" />
                                </circle>
                                {/* Core dot */}
                                <circle cx={pos.x} cy={pos.y} r="6" fill={colors.fill} stroke="#0a0e14" strokeWidth="2.5" />
                            </g>
                        );
                    })}

                    {/* Sri Lanka (small island) */}
                    <ellipse cx="255" cy="595" rx="14" ry="20"
                        fill="rgba(148,163,184,0.04)"
                        stroke="rgba(148,163,184,0.12)"
                        strokeWidth="0.6"
                    />
                </svg>
            </div>

            {/* === HTML Overlay: Callout Cards === */}
            {regions && Object.entries(regions).map(([region, data]) => {
                const colors = getHealthColor(data.avg_health);
                const cardPos: Record<string, { top: string; left: string }> = {
                    North: { top: '14%', left: '18%' },
                    West: { top: '44%', left: '5%' },
                    South: { top: '74%', left: '22%' },
                    East: { top: '36%', left: '62%' },
                };
                const pos = cardPos[region];
                if (!pos) return null;

                const isCritical = data.avg_health < 60;
                const matchingEvent = events.find(e => e.region === region && e.severity === 'critical');

                if (isCritical && matchingEvent) {
                    return (
                        <div key={region + '-card'} className="absolute z-20 pointer-events-none"
                            style={{ top: pos.top, left: pos.left }}>
                            <div className="bg-slate-900/85 backdrop-blur-md border border-red-500/40 rounded-lg p-3 shadow-2xl shadow-red-500/10 max-w-[210px]">
                                <div className="text-[10px] font-bold text-red-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                                    <span className="size-1.5 rounded-full bg-red-500 animate-pulse" />
                                    Critical Cluster
                                </div>
                                <h4 className="text-[13px] font-bold text-white mb-1">{region} Region</h4>
                                <p className="text-[11px] text-slate-400 leading-relaxed">
                                    {matchingEvent.description?.slice(0, 70)}. {data.count} vehicles affected.
                                </p>
                            </div>
                            <div className="w-px h-5 bg-gradient-to-b from-red-500/50 to-transparent ml-6" />
                        </div>
                    );
                }

                return (
                    <div key={region + '-label'} className="absolute z-20 pointer-events-none"
                        style={{ top: pos.top, left: pos.left }}>
                        <div className="flex items-center gap-2 bg-slate-900/70 backdrop-blur-sm border border-glass-border rounded px-2.5 py-1.5">
                            <span className="size-2 rounded-full" style={{ backgroundColor: colors.fill }} />
                            <span className="text-[11px] text-slate-300 font-medium">{region}</span>
                            <span className="text-[11px] font-bold" style={{ color: colors.fill }}>{data.avg_health.toFixed(0)}%</span>
                            <span className="text-[10px] text-slate-500">{data.count}v</span>
                        </div>
                    </div>
                );
            })}

            {/* Map Controls */}
            <div className="absolute top-16 right-3 flex flex-col gap-1 z-20">
                <button className="size-8 bg-slate-800/80 backdrop-blur border border-glass-border rounded flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer">
                    <span className="material-symbols-outlined text-[18px]">layers</span>
                </button>
                <button className="size-8 bg-slate-800/80 backdrop-blur border border-glass-border rounded flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer">
                    <span className="material-symbols-outlined text-[18px]">add</span>
                </button>
                <button className="size-8 bg-slate-800/80 backdrop-blur border border-glass-border rounded flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer">
                    <span className="material-symbols-outlined text-[18px]">remove</span>
                </button>
            </div>

            {/* Bottom fade */}
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0a0f18] to-transparent pointer-events-none" />
        </div>
    );
}
