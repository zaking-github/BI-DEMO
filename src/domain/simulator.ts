import type { HmiPoint } from './points';
import { evaluateAlarms } from './alarms';
import type { AlarmEvent } from './alarms';

export interface TrendSample {
  time: number;
  outletTemp: number;
  returnTemp: number;
  tankLevel: number;
  pressure: number;
  activePower: number;
}

export interface SimulatorState {
  points: Record<string, HmiPoint>;
  alarms: AlarmEvent[];
  trendSamples: TrendSample[];
}

function numberPoint(points: Record<string, HmiPoint>, id: string) {
  return Number(points[id].value);
}

function setPoint(points: Record<string, HmiPoint>, id: string, value: number | string | boolean) {
  points[id].value = value;
  points[id].updatedAt = Date.now();
}

function drift(current: number, target: number, step: number) {
  const delta = target - current;
  const bounded = Math.max(-step, Math.min(step, delta));
  return current + bounded + (Math.random() - 0.5) * step * 0.5;
}

function round(value: number, digits = 1) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

export function simulateTick(state: SimulatorState) {
  const { points, alarms, trendSamples } = state;
  const running = points['hp.running'].value === true;
  const targetTemp = numberPoint(points, 'hp.targetTemp');
  const outletTarget = running ? targetTemp : 38;
  const returnTarget = running ? targetTemp - 8 : 34;
  const powerTarget = running ? 62 + Math.random() * 12 : 4 + Math.random() * 2;
  const pressureTarget = running ? 0.43 : 0.18;
  const flowTarget = running ? 18 + Math.random() * 2 : 0;
  const levelCurrent = numberPoint(points, 'tank.level');
  const levelDelta = running ? 0.04 - Math.random() * 0.1 : -0.05 - Math.random() * 0.05;

  setPoint(points, 'hp.outletTemp', round(drift(numberPoint(points, 'hp.outletTemp'), outletTarget, 0.45), 1));
  setPoint(points, 'hp.returnTemp', round(drift(numberPoint(points, 'hp.returnTemp'), returnTarget, 0.35), 1));
  setPoint(points, 'hp.frequency', round(running ? drift(numberPoint(points, 'hp.frequency'), 42 + Math.random() * 8, 1.5) : 0, 1));
  setPoint(points, 'tank.level', round(Math.max(0, Math.min(100, levelCurrent + levelDelta)), 1));
  setPoint(points, 'water.pressure', round(drift(numberPoint(points, 'water.pressure'), pressureTarget, 0.025), 2));
  setPoint(points, 'water.flow', round(drift(numberPoint(points, 'water.flow'), flowTarget, 1.2), 1));
  setPoint(points, 'water.total', round(numberPoint(points, 'water.total') + Math.max(0, numberPoint(points, 'water.flow')) / 3600, 2));
  setPoint(points, 'power.voltage', round(380 + (Math.random() - 0.5) * 5, 0));
  setPoint(points, 'power.current', round(running ? 118 + Math.random() * 18 : 9 + Math.random() * 3, 0));
  setPoint(points, 'power.activePower', round(drift(numberPoint(points, 'power.activePower'), powerTarget, 2.2), 1));
  setPoint(points, 'power.frequency', round(50 + (Math.random() - 0.5) * 0.08, 2));
  setPoint(points, 'power.factor', round(running ? 0.91 + Math.random() * 0.05 : 0.7 + Math.random() * 0.08, 2));
  setPoint(points, 'power.energy', round(numberPoint(points, 'power.energy') + numberPoint(points, 'power.activePower') / 3600, 2));

  if (running) {
    setPoint(points, 'runtime.hp', round(numberPoint(points, 'runtime.hp') + 1 / 3600, 2));
    setPoint(points, 'runtime.circulationPump', round(numberPoint(points, 'runtime.circulationPump') + 1 / 3600, 2));
    setPoint(points, 'runtime.supplyPump', round(numberPoint(points, 'runtime.supplyPump') + 1 / 3600, 2));
  }

  evaluateAlarms(points, alarms);
  trendSamples.push({
    time: Date.now(),
    outletTemp: numberPoint(points, 'hp.outletTemp'),
    returnTemp: numberPoint(points, 'hp.returnTemp'),
    tankLevel: numberPoint(points, 'tank.level'),
    pressure: numberPoint(points, 'water.pressure'),
    activePower: numberPoint(points, 'power.activePower'),
  });

  if (trendSamples.length > 180) {
    trendSamples.splice(0, trendSamples.length - 180);
  }
}
