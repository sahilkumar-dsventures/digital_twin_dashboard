import React from 'react';

export default function KpiCards({ kpis }) {
    if (!kpis) return null;

    const cards = [
        {
            label: 'Active Robots',
            value: kpis.activeRobots,
            sub: `of ${kpis.totalRobots} total`,
            color: 'blue',
            icon: '🤖',
        },
        {
            label: 'Total Orders',
            value: kpis.totalOrders.toLocaleString(),
            sub: 'processed today',
            color: 'green',
            icon: '📦',
        },
        {
            label: 'Throughput',
            value: kpis.throughput,
            sub: 'items / hour',
            color: 'purple',
            icon: '⚡',
        },
        {
            label: 'Active Alerts',
            value: kpis.alerts,
            sub: 'requires attention',
            color: 'yellow',
            icon: '🔔',
        },
    ];

    return (
        <div className="grid-row grid-4">
            {cards.map((c) => (
                <div key={c.label} className={`kpi-card ${c.color}`}>
                    <div className={`kpi-icon ${c.color}`}>{c.icon}</div>
                    <div className="kpi-label">{c.label}</div>
                    <div className={`kpi-value ${c.color}`}>{c.value}</div>
                    <div className="kpi-sub">{c.sub}</div>
                </div>
            ))}
        </div>
    );
}
