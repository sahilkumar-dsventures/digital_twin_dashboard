import React from 'react';

function levelColor(pct) {
    if (pct > 50) return 'var(--accent-green)';
    if (pct > 25) return 'var(--accent-yellow)';
    return 'var(--accent-red)';
}

export default function InventoryLevels({ inventory }) {
    if (!inventory || inventory.length === 0) return null;

    return (
        <div className="panel">
            <div className="panel-header">
                <span className="panel-title">📊 Inventory Levels</span>
                <span className="panel-badge" style={{ background: 'rgba(16,185,129,0.12)', color: 'var(--accent-green)' }}>
                    {inventory.filter((i) => i.level > 50).length}/{inventory.length} OK
                </span>
            </div>
            <div className="inventory-list">
                {inventory.map((item) => (
                    <div key={item.zone} className="inventory-row">
                        <span className="inventory-zone">{item.zone}</span>
                        <div className="inventory-bar">
                            <div
                                className="inventory-bar-fill"
                                style={{
                                    width: `${item.level}%`,
                                    background: levelColor(item.level),
                                }}
                            />
                        </div>
                        <span className="inventory-percent" style={{ color: levelColor(item.level) }}>
                            {item.level}%
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
