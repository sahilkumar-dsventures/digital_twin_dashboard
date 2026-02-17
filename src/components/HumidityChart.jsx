import React, { useRef } from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer,
} from 'recharts';

const ZONE_COLORS = {
    A1: '#06b6d4', A2: '#3b82f6', A3: '#8b5cf6',
    B1: '#14b8a6', B2: '#f59e0b', B3: '#ef4444',
    C1: '#ec4899', C2: '#6366f1', C3: '#10b981',
};

const MAX_POINTS = 60;

export default function HumidityChart({ humidity }) {
    const historyRef = useRef([]);

    if (!humidity) return null;

    const point = { time: new Date().toLocaleTimeString('en-US', { hour12: false }) };
    humidity.forEach((h) => { point[h.zone] = h.value; });

    historyRef.current = [...historyRef.current, point].slice(-MAX_POINTS);
    const data = historyRef.current;

    const zones = humidity.map((h) => h.zone);

    return (
        <div className="panel">
            <div className="panel-header">
                <span className="panel-title">💧 Humidity — All Zones (%)</span>
                <span className="panel-badge" style={{ background: 'rgba(6,182,212,0.12)', color: 'var(--accent-cyan)' }}>
                    Live
                </span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
                <LineChart data={data} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="time" tick={{ fontSize: 10 }} interval="preserveStartEnd" />
                    <YAxis domain={[20, 85]} tick={{ fontSize: 10 }} />
                    <Tooltip
                        contentStyle={{
                            background: 'rgba(6,10,20,0.95)', border: '1px solid rgba(148,163,184,0.1)',
                            borderRadius: 8, fontSize: 12,
                        }}
                    />
                    {zones.map((z) => (
                        <Line
                            key={z}
                            type="monotone"
                            dataKey={z}
                            stroke={ZONE_COLORS[z]}
                            strokeWidth={2}
                            dot={false}
                            isAnimationActive={false}
                        />
                    ))}
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
