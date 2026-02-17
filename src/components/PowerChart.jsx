import React from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, ReferenceLine,
} from 'recharts';

export default function PowerChart({ power }) {
    if (!power) return null;

    const data = power.history.map((v, i) => ({ idx: i, kW: v }));

    return (
        <div className="panel">
            <div className="panel-header">
                <span className="panel-title">⚡ Power Consumption (kW)</span>
                <span className="panel-badge" style={{ background: 'rgba(139,92,246,0.12)', color: 'var(--accent-purple)' }}>
                    {power.current_kw} kW
                </span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={data} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
                    <defs>
                        <linearGradient id="powerGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.35} />
                            <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.02} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="idx" tick={false} />
                    <YAxis domain={[120, 280]} tick={{ fontSize: 10 }} />
                    <Tooltip
                        contentStyle={{
                            background: 'rgba(6,10,20,0.95)', border: '1px solid rgba(148,163,184,0.1)',
                            borderRadius: 8, fontSize: 12,
                        }}
                        labelFormatter={() => ''}
                    />
                    <ReferenceLine y={220} stroke="rgba(239,68,68,0.3)" strokeDasharray="6 4" label="" />
                    <Area
                        type="monotone"
                        dataKey="kW"
                        stroke="#8b5cf6"
                        strokeWidth={2}
                        fill="url(#powerGrad)"
                        isAnimationActive={false}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
