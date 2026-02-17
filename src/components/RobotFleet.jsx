import React from 'react';

function batteryColor(pct) {
    if (pct > 60) return 'var(--accent-green)';
    if (pct > 30) return 'var(--accent-yellow)';
    return 'var(--accent-red)';
}

export default function RobotFleet({ robots }) {
    if (!robots || robots.length === 0) return null;

    return (
        <div className="panel">
            <div className="panel-header">
                <span className="panel-title">🤖 Robot Fleet Status</span>
                <span className="panel-badge" style={{ background: 'rgba(16,185,129,0.12)', color: 'var(--accent-green)' }}>
                    {robots.filter((r) => r.status === 'active').length} active
                </span>
            </div>
            <div style={{ overflowX: 'auto' }}>
                <table className="robot-table">
                    <thead>
                        <tr>
                            <th>Robot ID</th>
                            <th>Status</th>
                            <th>Battery</th>
                            <th>Task</th>
                            <th>Location</th>
                        </tr>
                    </thead>
                    <tbody>
                        {robots.map((r) => (
                            <tr key={r.id}>
                                <td><span className="robot-id">{r.id}</span></td>
                                <td>
                                    <span className={`status-badge ${r.status}`}>
                                        <span className={`status-dot ${r.status}`}></span>
                                        {r.status}
                                    </span>
                                </td>
                                <td>
                                    <div className="battery-bar-container">
                                        <div className="battery-bar">
                                            <div
                                                className="battery-bar-fill"
                                                style={{
                                                    width: `${r.battery}%`,
                                                    background: batteryColor(r.battery),
                                                }}
                                            />
                                        </div>
                                        <span className="battery-text" style={{ color: batteryColor(r.battery) }}>
                                            {r.battery}%
                                        </span>
                                    </div>
                                </td>
                                <td style={{ color: 'var(--text-secondary)' }}>{r.task}</td>
                                <td style={{ color: 'var(--text-muted)' }}>{r.location}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
