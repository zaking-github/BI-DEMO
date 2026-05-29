import { computed, reactive, readonly, ref } from 'vue';
import { createPointMap, type HmiPoint, type PointValue } from '../domain/points';
import { createOperation, type OperationLog } from '../domain/operations';
import { simulateTick, type TrendSample } from '../domain/simulator';
import type { AlarmEvent } from '../domain/alarms';

const points = reactive<Record<string, HmiPoint>>(createPointMap());
const alarms = ref<AlarmEvent[]>([]);
const operations = ref<OperationLog[]>([]);
const trendSamples = ref<TrendSample[]>([]);

let timer: number | undefined;

function setPointValue(id: string, value: PointValue) {
  points[id].value = value;
  points[id].updatedAt = Date.now();
}

function addOperation(action: string, note: string) {
  operations.value.unshift(createOperation(action, note));
  if (operations.value.length > 80) {
    operations.value.pop();
  }
}

export function useHmiStore() {
  const activeAlarms = computed(() => alarms.value.filter((alarm) => alarm.status === 'active'));
  const unackedAlarms = computed(() => alarms.value.filter((alarm) => !alarm.acknowledgedAt));

  function start() {
    if (timer) {
      return;
    }
    simulateTick({ points, alarms: alarms.value, trendSamples: trendSamples.value });
    timer = window.setInterval(() => {
      simulateTick({ points, alarms: alarms.value, trendSamples: trendSamples.value });
    }, 1000);
  }

  function point(id: string) {
    return points[id];
  }

  function pointValue(id: string) {
    return points[id]?.value;
  }

  function startHeatPump() {
    if (points['hp.running'].value !== true) {
      setPointValue('runtime.startCount', Number(points['runtime.startCount'].value) + 1);
    }
    setPointValue('hp.running', true);
    setPointValue('pump.circulation', true);
    setPointValue('pump.supply', true);
    setPointValue('pump.return', true);
    setPointValue('valve.supply', true);
    setPointValue('valve.return', true);
    addOperation('启动热泵', '模拟命令已执行，未下发真实设备');
  }

  function stopHeatPump() {
    setPointValue('hp.running', false);
    setPointValue('pump.circulation', false);
    setPointValue('pump.supply', false);
    setPointValue('pump.return', false);
    addOperation('停止热泵', '模拟命令已执行，未下发真实设备');
  }

  function toggleMode() {
    const next = points['hp.mode'].value === 'AUTO' ? 'MANUAL' : 'AUTO';
    setPointValue('hp.mode', next);
    addOperation('切换模式', `运行模式切换为 ${next}`);
  }

  function applyParameters(values: Record<string, number>) {
    for (const [id, value] of Object.entries(values)) {
      setPointValue(id, value);
    }
    addOperation('参数写入', '模拟写入目标温度、液位限值等参数');
  }

  function acknowledgeAlarm(id: string) {
    const alarm = alarms.value.find((item) => item.id === id);
    if (!alarm) {
      return;
    }
    alarm.acknowledgedAt = Date.now();
    alarm.acknowledgedBy = 'DemoUser';
    addOperation('报警确认', `${alarm.message} 已确认`);
  }

  function resetRuntime() {
    setPointValue('runtime.hp', 0);
    setPointValue('runtime.circulationPump', 0);
    setPointValue('runtime.supplyPump', 0);
    setPointValue('runtime.startCount', 0);
    addOperation('累计时间清零', '模拟清零运行时间和启动次数');
  }

  function triggerHighTempAlarm() {
    setPointValue('hp.outletTemp', 64.5);
    addOperation('制造测试报警', '出水温度被临时置为高限以上');
  }

  return {
    points,
    alarms,
    activeAlarms,
    unackedAlarms,
    operations: readonly(operations),
    trendSamples: readonly(trendSamples),
    start,
    point,
    pointValue,
    startHeatPump,
    stopHeatPump,
    toggleMode,
    applyParameters,
    acknowledgeAlarm,
    resetRuntime,
    triggerHighTempAlarm,
  };
}
