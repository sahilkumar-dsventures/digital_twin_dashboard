import { WebSocketServer } from 'ws';

const PORT = 9765;
const wss = new WebSocketServer({ port: PORT });

/* ─── helpers ─── */
const rand = (min, max) => +(min + Math.random() * (max - min)).toFixed(2);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const drift = (v, delta, lo, hi) => clamp(v + rand(-delta, delta), lo, hi);

/* ─── state ─── */
const ZONES = ['A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'C1', 'C2', 'C3'];
const ROBOT_IDS = ['AGV-01', 'AGV-02', 'AGV-03', 'AGV-04', 'AMR-01', 'AMR-02', 'AMR-03', 'AMR-04', 'ARM-01', 'ARM-02', 'ARM-03', 'ARM-04'];
const TASKS = ['Picking', 'Packing', 'Sorting', 'Transporting', 'Charging', 'Idle', 'Maintenance', 'Loading'];
const STATUSES = ['active', 'active', 'active', 'active', 'idle', 'charging', 'error'];
const SEVERITIES = ['info', 'warning', 'critical'];
const ALERT_MESSAGES = [
    'Temperature spike detected',
    'Humidity above threshold',
    'Robot battery low',
    'Conveyor belt slowdown',
    'Inventory below minimum',
    'Unauthorized zone access',
    'Power consumption surge',
    'Sensor offline',
    'Maintenance schedule due',
    'Fire suppression check',
    'Door sensor triggered',
    'Weight limit exceeded',
];

let temps = Object.fromEntries(ZONES.map((z) => [z, rand(18, 28)]));
let humids = Object.fromEntries(ZONES.map((z) => [z, rand(35, 65)]));
let power = rand(150, 220);
let powerHistory = Array.from({ length: 60 }, () => rand(150, 220));
let robots = ROBOT_IDS.map((id) => ({
    id,
    status: pick(STATUSES),
    battery: Math.round(rand(15, 100)),
    task: pick(TASKS),
    location: `Zone ${pick(ZONES)}`,
}));
let inventory = Object.fromEntries(ZONES.map((z) => [z, Math.round(rand(15, 98))]));
let conveyorSpeed = rand(1.0, 2.5);
let conveyorItems = Math.round(rand(25, 60));
let totalOrders = Math.round(rand(1500, 2500));
let throughput = Math.round(rand(280, 420));
let alertsBuffer = [];

function tick() {
    const now = new Date().toISOString();

    // drift sensors
    for (const z of ZONES) {
        temps[z] = drift(temps[z], 0.4, 16, 35);
        humids[z] = drift(humids[z], 0.6, 25, 80);
        inventory[z] = Math.round(drift(inventory[z], 2, 5, 100));
    }

    power = drift(power, 3, 130, 260);
    powerHistory.push(power);
    if (powerHistory.length > 60) powerHistory.shift();

    conveyorSpeed = drift(conveyorSpeed, 0.1, 0.5, 3.0);
    conveyorItems = Math.round(drift(conveyorItems, 2, 15, 75));
    totalOrders += Math.round(rand(0, 3));
    throughput = Math.round(drift(throughput, 5, 200, 500));

    // update robots
    robots = robots.map((r) => ({
        ...r,
        status: Math.random() < 0.08 ? pick(STATUSES) : r.status,
        battery: Math.round(clamp(r.battery + (r.status === 'charging' ? rand(0.5, 1.5) : rand(-0.8, 0.2)), 5, 100)),
        task: Math.random() < 0.05 ? pick(TASKS) : r.task,
        location: Math.random() < 0.03 ? `Zone ${pick(ZONES)}` : r.location,
    }));

    // maybe push alert
    if (Math.random() < 0.3) {
        alertsBuffer.unshift({
            id: Date.now(),
            severity: pick(SEVERITIES),
            message: `${pick(ALERT_MESSAGES)} in Zone ${pick(ZONES)}`,
            time: now,
        });
        if (alertsBuffer.length > 50) alertsBuffer.length = 50;
    }

    const activeRobots = robots.filter((r) => r.status === 'active').length;
    const activeAlerts = alertsBuffer.filter((a) => a.severity !== 'info').length;

    return {
        timestamp: now,
        kpis: {
            activeRobots,
            totalRobots: robots.length,
            totalOrders,
            throughput,
            alerts: Math.min(activeAlerts, 99),
        },
        temperature: ZONES.map((z) => ({ zone: z, value: +temps[z].toFixed(1) })),
        humidity: ZONES.map((z) => ({ zone: z, value: +humids[z].toFixed(1) })),
        power: { current_kw: +power.toFixed(1), history: powerHistory.map((v) => +v.toFixed(1)) },
        robots,
        inventory: ZONES.map((z) => ({ zone: z, level: inventory[z] })),
        conveyor: { speed_mps: +conveyorSpeed.toFixed(2), items_per_min: conveyorItems },
        alerts: alertsBuffer.slice(0, 20),
    };
}

/* ─── broadcast ─── */
console.log(`🏭 Digital Twin WS server on ws://localhost:${PORT}`);

setInterval(() => {
    const payload = JSON.stringify(tick());
    wss.clients.forEach((client) => {
        if (client.readyState === 1) client.send(payload);
    });
}, 1000);

wss.on('connection', (ws) => {
    console.log('📡 Client connected');
    ws.send(JSON.stringify(tick()));
    ws.on('close', () => console.log('📡 Client disconnected'));
});
