# Heat Pump HMI Frontend MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a frontend-only heat pump Web HMI/SCADA demo with simulated realtime data, navigation, alarms, trends, runtime, and power pages.

**Architecture:** A Vue 3 SPA renders an industrial HMI shell and consumes a shared reactive demo store. Domain files define points, simulation, alarm evaluation, trend history, and operation logs so view components stay focused on presentation.

**Tech Stack:** Vue 3, TypeScript, Vite, Ant Design Vue, ECharts, SVG, CSS.

---

## File Structure

- Create `package.json`: scripts and dependencies.
- Create `index.html`: Vite entry page.
- Create `tsconfig.json`, `tsconfig.node.json`, `vite.config.ts`: TypeScript and Vite config.
- Create `src/main.ts`: app bootstrap and Ant Design CSS import.
- Create `src/App.vue`: HMI shell with top bar, side navigation, and router view.
- Create `src/router.ts`: route definitions.
- Create `src/styles.css`: global industrial UI styling.
- Create `src/domain/points.ts`: point ids, point types, and initial values.
- Create `src/domain/alarms.ts`: alarm rule evaluation.
- Create `src/domain/operations.ts`: operation log types.
- Create `src/domain/simulator.ts`: one-second simulation update.
- Create `src/composables/useHmiStore.ts`: shared reactive state and commands.
- Create `src/components/hmi/MetricCard.vue`: compact metric tile.
- Create `src/components/hmi/StatusTag.vue`: quality and running state tag.
- Create `src/components/hmi/ProcessDiagram.vue`: SVG heat pump process diagram.
- Create `src/views/MainView.vue`: main process page.
- Create `src/views/ParametersView.vue`: writable parameter page.
- Create `src/views/AlarmsView.vue`: alarm table and acknowledge action.
- Create `src/views/TrendsView.vue`: ECharts realtime trend page.
- Create `src/views/RuntimeView.vue`: runtime counters and reset.
- Create `src/views/PowerView.vue`: electrical parameter page.

## Tasks

### Task 1: Scaffold Vue App

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `src/main.ts`
- Create: `src/App.vue`
- Create: `src/router.ts`
- Create: `src/styles.css`

- [ ] **Step 1: Create package and Vite config**

Add dependencies for Vue, Vue Router, Ant Design Vue, ECharts, and TypeScript build tooling.

- [ ] **Step 2: Create app shell**

Create the root Vue shell with a top status bar, side menu, and router outlet.

- [ ] **Step 3: Run install**

Run: `npm install`

Expected: dependencies install successfully.

- [ ] **Step 4: Run build**

Run: `npm run build`

Expected: TypeScript and Vite build complete without errors.

### Task 2: Add HMI Domain Store

**Files:**
- Create: `src/domain/points.ts`
- Create: `src/domain/alarms.ts`
- Create: `src/domain/operations.ts`
- Create: `src/domain/simulator.ts`
- Create: `src/composables/useHmiStore.ts`

- [ ] **Step 1: Define points**

Define analog, digital, enum, parameter, and command points for heat pump, tank, pumps, valves, water, and power values.

- [ ] **Step 2: Define alarm rules**

Create threshold checks for outlet temperature, tank level, pressure, and offline quality.

- [ ] **Step 3: Define simulator**

Add one-second update logic for running state, temperatures, pressure, flow, energy, runtime, and trend samples.

- [ ] **Step 4: Define commands**

Add start, stop, mode toggle, parameter write, alarm acknowledge, and counter reset actions with operation log entries.

- [ ] **Step 5: Run build**

Run: `npm run build`

Expected: domain types compile.

### Task 3: Build Main HMI Page

**Files:**
- Create: `src/components/hmi/MetricCard.vue`
- Create: `src/components/hmi/StatusTag.vue`
- Create: `src/components/hmi/ProcessDiagram.vue`
- Create: `src/views/MainView.vue`

- [ ] **Step 1: Create reusable display components**

Metric cards and status tags render point value, unit, quality, and state.

- [ ] **Step 2: Create process diagram**

Use SVG for heat pump, hot water tank, pumps, valves, pipes, and bound labels.

- [ ] **Step 3: Create main view**

Compose process diagram, key metrics, and simulated control buttons.

- [ ] **Step 4: Run build**

Run: `npm run build`

Expected: main page compiles.

### Task 4: Build Detail Pages

**Files:**
- Create: `src/views/ParametersView.vue`
- Create: `src/views/AlarmsView.vue`
- Create: `src/views/TrendsView.vue`
- Create: `src/views/RuntimeView.vue`
- Create: `src/views/PowerView.vue`

- [ ] **Step 1: Create parameters view**

Use Ant Design form controls and confirmation modal for simulated writes.

- [ ] **Step 2: Create alarms view**

Use Ant Design table for active and historical alarms with acknowledge action.

- [ ] **Step 3: Create trends view**

Use ECharts line chart for rolling realtime history.

- [ ] **Step 4: Create runtime view**

Show runtime and start count counters with reset confirmation.

- [ ] **Step 5: Create power view**

Show electrical metrics and compact trend chart.

- [ ] **Step 6: Run build**

Run: `npm run build`

Expected: all routes compile.

### Task 5: Verify Browser Behavior

**Files:**
- Modify only if verification reveals defects.

- [ ] **Step 1: Start dev server**

Run: `npm run dev`

Expected: Vite prints a local URL.

- [ ] **Step 2: Open browser**

Open the local URL and verify navigation, values, and charts render.

- [ ] **Step 3: Exercise controls**

Click start, stop, auto/manual, parameter write, alarm acknowledge, and counter reset.

- [ ] **Step 4: Final build**

Run: `npm run build`

Expected: production build succeeds.

## Plan Review

- Spec coverage: all approved frontend-only MVP pages are covered.
- Scope control: backend, real PLC, authentication, database, and SCADA editor are excluded.
- Placeholder scan: no TBD/TODO placeholders are required for execution.
- Type consistency: point, alarm, operation, and command terms are consistent across tasks.
