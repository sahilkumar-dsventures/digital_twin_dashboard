import React, { useState, useEffect } from 'react';
import useWebSocket from './hooks/useWebSocket';
import KpiCards from './components/KpiCards';
import TemperatureChart from './components/TemperatureChart';
import HumidityChart from './components/HumidityChart';
import PowerChart from './components/PowerChart';
import RobotFleet from './components/RobotFleet';
import InventoryLevels from './components/InventoryLevels';
import ConveyorGauge from './components/ConveyorGauge';
import AlertsFeed from './components/AlertsFeed';
import WarehouseHeatmap from './components/WarehouseHeatmap';

function Clock() {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const id = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(id);
    }, []);
    return (
        <span className="header-clock">
            {time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            {' • '}
            {time.toLocaleTimeString('en-US', { hour12: false })}
        </span>
    );
}

export default function App() {
    const { data, connected } = useWebSocket();

    return (
        <div className="app-layout">
            {/* ─── Sidebar ─── */}
            <aside className="sidebar">
                <div className="sidebar-logo">DT</div>
                <div className="sidebar-icon active" title="Dashboard">📊</div>
                <div className="sidebar-icon" title="Robots">🤖</div>
                <div className="sidebar-icon" title="Inventory">📦</div>
                <div className="sidebar-icon" title="Power">⚡</div>
                <div className="sidebar-icon" title="Alerts">🚨</div>
                <div className="sidebar-icon" title="Analytics">📈</div>
                <div className="sidebar-spacer" />
                <div className="sidebar-icon" title="Settings">⚙️</div>
            </aside>

            {/* ─── Main ─── */}
            <div className="main-area">
                {/* Header */}
                <header className="header">
                    <div className="header-left">
                        <div>
                            <div className="header-title">Digital Twin — Warehouse Operations</div>
                            <div className="header-subtitle">Real-time sensor monitoring & fleet management</div>
                        </div>
                    </div>
                    <div className="header-right">
                        <div className="connection-status">
                            <span className={`connection-dot ${connected ? '' : 'disconnected'}`} />
                            {connected ? 'Connected' : 'Reconnecting…'}
                        </div>
                        <Clock />
                    </div>
                </header>

                {/* Content */}
                <main className="content fade-in">
                    {!data ? (
                        <div style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            flex: 1, color: 'var(--text-muted)', fontSize: '1rem',
                        }}>
                            ⏳ Waiting for sensor data…
                        </div>
                    ) : (
                        <>
                            {/* Row 1: KPI Cards */}
                            <KpiCards kpis={data.kpis} />

                            {/* Row 2: Temperature + Humidity */}
                            <div className="grid-row grid-2">
                                <TemperatureChart temperature={data.temperature} />
                                <HumidityChart humidity={data.humidity} />
                            </div>

                            {/* Row 3: Power + Heatmap + Conveyor */}
                            <div className="grid-row grid-3">
                                <PowerChart power={data.power} />
                                <WarehouseHeatmap temperature={data.temperature} />
                                <ConveyorGauge conveyor={data.conveyor} />
                            </div>

                            {/* Row 4: Robot Fleet + Inventory + Alerts */}
                            <div className="grid-row grid-3">
                                <RobotFleet robots={data.robots} />
                                <InventoryLevels inventory={data.inventory} />
                                <AlertsFeed alerts={data.alerts} />
                            </div>
                        </>
                    )}
                </main>
            </div>
        </div>
    );
}
