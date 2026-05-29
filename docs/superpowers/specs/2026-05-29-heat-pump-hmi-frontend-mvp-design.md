# Heat Pump HMI Frontend MVP Design

## Goal

Build a frontend-only heat pump industrial HMI demo that looks and behaves like a first-stage Web HMI/SCADA screen. It must show a main process page, parameters, alarms, and trends using simulated realtime data.

## Scope

In scope:
- Vue 3, TypeScript, Vite single page app.
- Ant Design Vue for shell, tables, forms, buttons, tags, and modals.
- ECharts for trend charts.
- SVG and HTML/CSS for the process diagram.
- Simulated point data refreshing every 1-3 seconds.
- Simulated control actions for start, stop, auto/manual, reset alarm, and parameter write.
- Local operation log kept in frontend state for this demo session.

Out of scope for this first version:
- Spring Boot backend.
- PostgreSQL, TimescaleDB, Redis, EMQX, MQTT, Node-RED.
- Real PLC or gateway integration.
- Login, role management, and real permission enforcement.
- Full drag-and-drop SCADA editor.
- Multi-site BI analytics.
- Persistent storage after browser refresh.

## Assumptions

- The first goal is visual demonstration and interaction proof, not production data integration.
- The layout should resemble industrial HMI: dense information, clear states, restrained styling, and fast scanability.
- All writable operations are simulated and must visibly indicate that no real equipment is controlled.
- The main screen should be useful on a desktop display first. Basic responsive behavior is enough for this MVP.

## Pages

### Main Page

The main page contains:
- Top status bar with project name, current time, connection state, running state, alarm count, and demo mode indicator.
- Left navigation for Main, Parameters, Alarms, Trends, Runtime, and Power.
- Center process diagram with heat pump unit, hot water tank, circulation pump, supply pump, return pump, valves, and pipes.
- Bound realtime values for temperatures, pressure, liquid level, water flow, water total, electric power, and accumulated energy.
- Right summary panel for key states and command buttons.

The process diagram uses fixed SVG coordinates for this MVP. Equipment state changes affect color, glow, rotation animation, or tags.

### Parameters Page

The parameters page contains:
- Current mode, target outlet temperature, pump frequency, tank high/low level limits, and alarm thresholds.
- Editable controls for simulated writable parameters.
- A confirmation modal before applying parameter changes.
- A local operation log entry after each simulated write.

### Alarms Page

The alarms page contains:
- Current active alarms.
- Historical alarms generated during the demo session.
- Alarm severity, point, value, threshold, status, occurrence time, recovery time, and acknowledge time.
- Simulated acknowledge action with confirmation.

### Trends Page

The trends page contains:
- ECharts realtime line chart.
- Series for outlet temperature, return temperature, tank level, pressure, and electric power.
- A small selector to enable or disable series.
- Rolling in-memory history for the current browser session.

### Runtime Page

The runtime page contains:
- Simulated runtime accumulation for heat pump and pumps.
- Simulated start count.
- Clear counters action with confirmation and operation log entry.

### Power Page

The power page contains:
- Voltage, current, active power, frequency, power factor, and accumulated energy.
- A compact trend chart for power and energy increment.

## Data Model

The frontend defines points with:
- `id`: stable point id.
- `name`: display name.
- `unit`: optional unit.
- `type`: analog, digital, enum, command, or parameter.
- `writable`: whether the point can be changed through simulated commands.
- `value`: latest value.
- `quality`: good, bad, or offline.
- `updatedAt`: timestamp.

The simulator owns point updates. Pages consume point state through a Pinia store or a simple Vue composable. For MVP simplicity, use a composable unless state sharing becomes awkward.

## Realtime Simulation

The simulator updates every 1 second:
- Temperatures drift toward target values with random noise.
- Tank level rises or falls based on running state.
- Pressure and flow follow pump state.
- Electric power follows heat pump running state.
- Runtime counters increase while equipment is running.
- Alarm events are generated when simulated values cross thresholds.

## Control Behavior

Supported simulated controls:
- Start heat pump.
- Stop heat pump.
- Toggle auto/manual.
- Acknowledge alarm.
- Clear runtime counters.
- Apply parameter changes.

Each control:
- Shows a confirmation modal for risky actions.
- Updates frontend state only.
- Adds an operation log record with action, operator label `DemoUser`, time, result, and note.

## Architecture

The app is a frontend-only SPA. It uses a small domain layer for point definitions, simulation, alarms, and operation logs. Views render state through components and do not own simulator logic.

Suggested structure:
- `src/main.ts`: app bootstrap.
- `src/App.vue`: application shell.
- `src/router.ts`: page routes.
- `src/domain/points.ts`: point ids, types, initial point definitions.
- `src/domain/simulator.ts`: update loop and derived values.
- `src/domain/alarms.ts`: alarm rules and event creation.
- `src/domain/operations.ts`: operation log types and helpers.
- `src/composables/useHmiStore.ts`: shared reactive HMI state.
- `src/components/hmi/ProcessDiagram.vue`: SVG process page.
- `src/components/hmi/MetricCard.vue`: compact metric display.
- `src/components/hmi/StatusTag.vue`: reusable status display.
- `src/views/MainView.vue`: main HMI page.
- `src/views/ParametersView.vue`: parameter page.
- `src/views/AlarmsView.vue`: alarm page.
- `src/views/TrendsView.vue`: trend page.
- `src/views/RuntimeView.vue`: runtime page.
- `src/views/PowerView.vue`: power page.

## Testing And Verification

Minimum verification for this MVP:
- Install dependencies.
- Run TypeScript build.
- Run local dev server.
- Open app in browser.
- Confirm main page renders process diagram.
- Confirm values refresh automatically.
- Confirm start/stop changes state.
- Confirm alarms can be generated and acknowledged.
- Confirm trend chart receives live data.
- Confirm no console errors during normal navigation.

## Acceptance Criteria

- The app starts locally with `npm run dev`.
- The main screen displays heat pump process flow with changing realtime values.
- Page navigation works without full reload.
- Parameter writes are simulated with confirmation and operation log.
- Alarms appear, recover, and can be acknowledged in the demo session.
- Trend chart updates from simulated point history.
- The UI clearly indicates demo/simulated mode.
