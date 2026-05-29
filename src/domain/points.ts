export type PointType = 'analog' | 'digital' | 'enum' | 'parameter' | 'command';
export type PointQuality = 'good' | 'bad' | 'offline';
export type PointValue = number | string | boolean;

export interface HmiPoint {
  id: string;
  name: string;
  unit?: string;
  type: PointType;
  writable: boolean;
  value: PointValue;
  quality: PointQuality;
  updatedAt: number;
}

const now = Date.now();

export const initialPoints: HmiPoint[] = [
  { id: 'hp.running', name: '热泵运行', type: 'digital', writable: true, value: true, quality: 'good', updatedAt: now },
  { id: 'hp.mode', name: '运行模式', type: 'enum', writable: true, value: 'AUTO', quality: 'good', updatedAt: now },
  { id: 'hp.outletTemp', name: '出水温度', unit: '°C', type: 'analog', writable: false, value: 54.2, quality: 'good', updatedAt: now },
  { id: 'hp.returnTemp', name: '回水温度', unit: '°C', type: 'analog', writable: false, value: 46.8, quality: 'good', updatedAt: now },
  { id: 'hp.targetTemp', name: '目标温度', unit: '°C', type: 'parameter', writable: true, value: 55, quality: 'good', updatedAt: now },
  { id: 'hp.frequency', name: '压缩机频率', unit: 'Hz', type: 'analog', writable: false, value: 42, quality: 'good', updatedAt: now },
  { id: 'tank.level', name: '水箱液位', unit: '%', type: 'analog', writable: false, value: 72, quality: 'good', updatedAt: now },
  { id: 'tank.highLimit', name: '液位高限', unit: '%', type: 'parameter', writable: true, value: 92, quality: 'good', updatedAt: now },
  { id: 'tank.lowLimit', name: '液位低限', unit: '%', type: 'parameter', writable: true, value: 25, quality: 'good', updatedAt: now },
  { id: 'water.pressure', name: '供水压力', unit: 'MPa', type: 'analog', writable: false, value: 0.43, quality: 'good', updatedAt: now },
  { id: 'water.flow', name: '瞬时流量', unit: 'm³/h', type: 'analog', writable: false, value: 18.6, quality: 'good', updatedAt: now },
  { id: 'water.total', name: '累计水量', unit: 'm³', type: 'analog', writable: false, value: 12830, quality: 'good', updatedAt: now },
  { id: 'pump.circulation', name: '循环泵', type: 'digital', writable: true, value: true, quality: 'good', updatedAt: now },
  { id: 'pump.supply', name: '供水泵', type: 'digital', writable: true, value: true, quality: 'good', updatedAt: now },
  { id: 'pump.return', name: '回水泵', type: 'digital', writable: true, value: true, quality: 'good', updatedAt: now },
  { id: 'valve.supply', name: '供水阀', type: 'digital', writable: true, value: true, quality: 'good', updatedAt: now },
  { id: 'valve.return', name: '回水阀', type: 'digital', writable: true, value: true, quality: 'good', updatedAt: now },
  { id: 'power.voltage', name: '三相电压', unit: 'V', type: 'analog', writable: false, value: 381, quality: 'good', updatedAt: now },
  { id: 'power.current', name: '总电流', unit: 'A', type: 'analog', writable: false, value: 126, quality: 'good', updatedAt: now },
  { id: 'power.activePower', name: '有功功率', unit: 'kW', type: 'analog', writable: false, value: 68, quality: 'good', updatedAt: now },
  { id: 'power.frequency', name: '电源频率', unit: 'Hz', type: 'analog', writable: false, value: 50, quality: 'good', updatedAt: now },
  { id: 'power.factor', name: '功率因数', type: 'analog', writable: false, value: 0.93, quality: 'good', updatedAt: now },
  { id: 'power.energy', name: '累计电耗', unit: 'kWh', type: 'analog', writable: false, value: 56320, quality: 'good', updatedAt: now },
  { id: 'runtime.hp', name: '热泵运行时间', unit: 'h', type: 'analog', writable: false, value: 1286.4, quality: 'good', updatedAt: now },
  { id: 'runtime.circulationPump', name: '循环泵运行时间', unit: 'h', type: 'analog', writable: false, value: 1310.1, quality: 'good', updatedAt: now },
  { id: 'runtime.supplyPump', name: '供水泵运行时间', unit: 'h', type: 'analog', writable: false, value: 1178.8, quality: 'good', updatedAt: now },
  { id: 'runtime.startCount', name: '启动次数', unit: '次', type: 'analog', writable: false, value: 346, quality: 'good', updatedAt: now },
];

export function createPointMap() {
  return initialPoints.reduce<Record<string, HmiPoint>>((map, point) => {
    map[point.id] = { ...point };
    return map;
  }, {});
}
