import React from 'react';

const SEVERITY_ICON = {
    critical: '🔴',
    warning: '🟡',
    info: '🔵',
};

export default function AlertsFeed({ alerts }) {
    if (!alerts || alerts.length === 0) return null;

    return (
        <div className="panel">
            <div className="panel-header">
                <span className="panel-title">🚨 Alerts &amp; Events</span>
                <span className="panel-badge" style={{ background: 'rgba(239,68,68,0.12)', color: 'var(--accent-red)' }}>
                    {alerts.filter((a) => a.severity === 'critical').length} critical
                </span>
            </div>
            <div className="alerts-list">
                {alerts.map((a) => (
                    <div key={a.id} className={`alert-item ${a.severity}`}>
                        <span className="alert-icon">{SEVERITY_ICON[a.severity] || '🔵'}</span>
                        <div className="alert-content">
                            <div className="alert-message">{a.message}</div>
                            <div className="alert-time">
                                {new Date(a.time).toLocaleTimeString('en-US', { hour12: false })}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
