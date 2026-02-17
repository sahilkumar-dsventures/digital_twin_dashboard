import React from 'react';

export default function ConveyorGauge({ conveyor }) {
    if (!conveyor) return null;

    const { speed_mps, items_per_min } = conveyor;
    const maxSpeed = 3.0;
    const pct = Math.min(speed_mps / maxSpeed, 1);

    // Arc geometry
    const cx = 90, cy = 90, r = 70;
    const startAngle = Math.PI;
    const endAngle = 0;
    const totalArc = Math.PI;

    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy - r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy - r * Math.sin(endAngle);

    const circumference = totalArc * r;
    const dashLen = circumference * pct;

    // Color based on speed
    let strokeColor = '#10b981';
    if (pct > 0.8) strokeColor = '#ef4444';
    else if (pct > 0.6) strokeColor = '#f59e0b';

    return (
        <div className="panel">
            <div className="panel-header">
                <span className="panel-title">🏭 Conveyor System</span>
            </div>
            <div className="gauge-container">
                <svg className="gauge-svg" viewBox="0 0 180 110">
                    <path
                        d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`}
                        className="gauge-bg"
                    />
                    <path
                        d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`}
                        className="gauge-fill"
                        stroke={strokeColor}
                        strokeDasharray={`${circumference}`}
                        strokeDashoffset={circumference - dashLen}
                    />
                    <text x={cx} y={cy - 8} className="gauge-value-text">
                        {speed_mps.toFixed(1)}
                    </text>
                    <text x={cx} y={cy + 10} className="gauge-unit-text">
                        m/s
                    </text>
                </svg>
                <div className="gauge-stats">
                    <div className="gauge-stat">
                        <div className="gauge-stat-value">{items_per_min}</div>
                        <div className="gauge-stat-label">Items / Min</div>
                    </div>
                    <div className="gauge-stat">
                        <div className="gauge-stat-value" style={{ color: 'var(--accent-purple)' }}>
                            {(items_per_min * 60).toLocaleString()}
                        </div>
                        <div className="gauge-stat-label">Items / Hour</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
