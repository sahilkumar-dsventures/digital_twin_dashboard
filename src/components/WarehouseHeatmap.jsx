import React from 'react';

function tempToColor(temp) {
    // 16°C → blue, 24°C → green, 30°C → yellow, 35°C → red
    const t = Math.max(16, Math.min(35, temp));
    const pct = (t - 16) / (35 - 16); // 0..1

    if (pct < 0.33) {
        // blue → green
        const p = pct / 0.33;
        return `rgb(${Math.round(59 - 53 * p)}, ${Math.round(130 + 55 * p)}, ${Math.round(246 - 115 * p)})`;
    } else if (pct < 0.66) {
        // green → yellow
        const p = (pct - 0.33) / 0.33;
        return `rgb(${Math.round(6 + 239 * p)}, ${Math.round(185 - 27 * p)}, ${Math.round(131 - 120 * p)})`;
    } else {
        // yellow → red
        const p = (pct - 0.66) / 0.34;
        return `rgb(${Math.round(245 - 6 * p)}, ${Math.round(158 - 90 * p)}, ${Math.round(11 + 57 * p)})`;
    }
}

export default function WarehouseHeatmap({ temperature }) {
    if (!temperature) return null;

    return (
        <div className="panel">
            <div className="panel-header">
                <span className="panel-title">🗺️ Warehouse Zone Heatmap</span>
                <span className="panel-badge" style={{ background: 'rgba(245,158,11,0.12)', color: 'var(--accent-yellow)' }}>
                    Temperature
                </span>
            </div>
            <div className="heatmap-grid">
                {temperature.map((t) => {
                    const bg = tempToColor(t.value);
                    return (
                        <div
                            key={t.zone}
                            className="heatmap-cell"
                            style={{
                                background: bg,
                                boxShadow: `0 0 20px ${bg}44`,
                            }}
                        >
                            <span className="heatmap-zone-label">{t.zone}</span>
                            <span className="heatmap-value">{t.value}°</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
