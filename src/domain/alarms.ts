import type { HmiPoint } from './points';

export type AlarmSeverity = '高' | '中' | '低';
export type AlarmStatus = 'active' | 'recovered';

export interface AlarmRule {
  id: string;
  pointId: string;
  severity: AlarmSeverity;
  message: string;
  condition: (value: number, points: Record<string, HmiPoint>) => boolean;
  thresholdText: (points: Record<string, HmiPoint>) => string;
}

export interface AlarmEvent {
  id: string;
  ruleId: string;
  pointId: string;
  pointName: string;
  severity: AlarmSeverity;
  message: string;
  value: number;
  threshold: string;
  status: AlarmStatus;
  occurredAt: number;
  recoveredAt?: number;
  acknowledgedAt?: number;
  acknowledgedBy?: string;
}

export const alarmRules: AlarmRule[] = [
  {
    id: 'outlet-temp-high',
    pointId: 'hp.outletTemp',
    severity: '高',
    message: '出水温度高限报警',
    condition: (value) => value >= 62,
    thresholdText: () => '>= 62 °C',
  },
  {
    id: 'tank-level-low',
    pointId: 'tank.level',
    severity: '中',
    message: '水箱液位低限报警',
    condition: (value, points) => value <= Number(points['tank.lowLimit'].value),
    thresholdText: (points) => `<= ${points['tank.lowLimit'].value} %`,
  },
  {
    id: 'tank-level-high',
    pointId: 'tank.level',
    severity: '中',
    message: '水箱液位高限报警',
    condition: (value, points) => value >= Number(points['tank.highLimit'].value),
    thresholdText: (points) => `>= ${points['tank.highLimit'].value} %`,
  },
  {
    id: 'pressure-low',
    pointId: 'water.pressure',
    severity: '高',
    message: '供水压力低报警',
    condition: (value) => value <= 0.25,
    thresholdText: () => '<= 0.25 MPa',
  },
];

export function evaluateAlarms(points: Record<string, HmiPoint>, events: AlarmEvent[]) {
  const now = Date.now();

  for (const rule of alarmRules) {
    const point = points[rule.pointId];
    const value = Number(point.value);
    const active = events.find((event) => event.ruleId === rule.id && event.status === 'active');
    const isAlarm = rule.condition(value, points);

    if (isAlarm && !active) {
      events.unshift({
        id: `alarm-${now}-${rule.id}`,
        ruleId: rule.id,
        pointId: point.id,
        pointName: point.name,
        severity: rule.severity,
        message: rule.message,
        value,
        threshold: rule.thresholdText(points),
        status: 'active',
        occurredAt: now,
      });
    }

    if (!isAlarm && active) {
      active.status = 'recovered';
      active.recoveredAt = now;
      active.value = value;
    }
  }
}
