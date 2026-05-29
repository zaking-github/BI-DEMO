<script setup lang="ts">
import { computed } from 'vue';
import { Modal } from 'ant-design-vue';
import MetricCard from '../components/hmi/MetricCard.vue';
import ProcessDiagram from '../components/hmi/ProcessDiagram.vue';
import StatusTag from '../components/hmi/StatusTag.vue';
import { useHmiStore } from '../composables/useHmiStore';

const store = useHmiStore();
const running = computed(() => store.pointValue('hp.running') === true);

const metrics = ['hp.outletTemp', 'hp.returnTemp', 'tank.level', 'water.pressure', 'water.flow', 'power.activePower', 'power.energy', 'hp.frequency'];

function confirmAction(title: string, onOk: () => void) {
  Modal.confirm({
    title,
    content: '当前为前端模拟模式，不会向真实设备下发命令。',
    okText: '确认',
    cancelText: '取消',
    onOk,
  });
}
</script>

<template>
  <div class="main-grid">
    <section class="panel process-panel">
      <div class="panel-header">
        <h2 class="panel-title">热泵系统主流程图</h2>
        <div class="device-state">
          <StatusTag :active="running" active-text="热泵运行" inactive-text="热泵停止" />
          <a-tag color="gold">模拟数据</a-tag>
        </div>
      </div>
      <div class="panel-body">
        <ProcessDiagram />
      </div>
    </section>

    <aside class="panel command-panel">
      <div class="panel-header">
        <h2 class="panel-title">运行摘要</h2>
      </div>
      <div class="panel-body side-stack">
        <div class="operation-state" :class="{ running }">
          <span class="state-label">当前状态</span>
          <strong>{{ running ? 'RUNNING' : 'STOPPED' }}</strong>
        </div>
        <div class="summary-list">
          <div class="summary-row">
            <span>运行模式</span>
            <strong>{{ store.pointValue('hp.mode') }}</strong>
          </div>
          <div class="summary-row">
            <span>目标温度</span>
            <strong>{{ store.pointValue('hp.targetTemp') }} °C</strong>
          </div>
          <div class="summary-row">
            <span>活动报警</span>
            <strong>{{ store.activeAlarms.value.length }} 条</strong>
          </div>
        </div>
        <div class="command-buttons">
          <button class="hmi-command start" @click="confirmAction('确认启动热泵？', store.startHeatPump)">
            <span>启动</span>
            <small>START</small>
          </button>
          <button class="hmi-command stop" @click="confirmAction('确认停止热泵？', store.stopHeatPump)">
            <span>停止</span>
            <small>STOP</small>
          </button>
          <button class="hmi-command neutral" @click="store.toggleMode">
            <span>自动/手动</span>
            <small>MODE</small>
          </button>
          <button class="hmi-command warn" @click="store.triggerHighTempAlarm">
            <span>测试报警</span>
            <small>ALARM TEST</small>
          </button>
        </div>
      </div>
    </aside>

    <section class="metric-grid main-metrics">
      <MetricCard
        v-for="(id, index) in metrics"
        :key="id"
        :point="store.point(id)"
        :accent="index < 2 ? 'orange' : index === 2 ? 'green' : 'blue'"
      />
    </section>
  </div>
</template>

<style scoped>
.main-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 286px;
  gap: 12px;
}

.process-panel {
  min-width: 0;
}

.command-panel {
  min-width: 0;
}

.device-state {
  display: flex;
  align-items: center;
  gap: 10px;
}

.side-stack {
  display: grid;
  gap: 12px;
}

.operation-state {
  display: grid;
  gap: 8px;
  padding: 14px;
  border: 1px solid rgba(130, 151, 172, 0.24);
  border-radius: 6px;
  background: linear-gradient(180deg, #111d2a, #0a1420);
}

.operation-state.running {
  border-color: rgba(53, 208, 127, 0.42);
}

.state-label {
  color: #8297a9;
  font-size: 12px;
}

.operation-state strong {
  color: #35d07f;
  font-size: 28px;
  font-weight: 850;
  letter-spacing: 0;
}

.summary-list {
  border: 1px solid rgba(105, 133, 161, 0.22);
  border-radius: 6px;
  padding: 2px 12px;
  background: rgba(7, 16, 27, 0.48);
}

.summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid rgba(108, 161, 210, 0.16);
  color: #9fb5cc;
}

.summary-row:last-child {
  border-bottom: 0;
}

.summary-row strong {
  color: #f3f9ff;
  font-size: 18px;
}

.command-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  width: 100%;
}

.hmi-command {
  min-height: 64px;
  border: 1px solid rgba(132, 154, 176, 0.28);
  border-radius: 6px;
  cursor: pointer;
  color: #f7fbff;
  font-family: inherit;
  text-align: left;
  transition:
    transform 0.16s ease,
    border-color 0.16s ease,
    filter 0.16s ease;
}

.hmi-command:hover {
  transform: translateY(-1px);
  filter: brightness(1.08);
}

.hmi-command span,
.hmi-command small {
  display: block;
  padding-left: 12px;
}

.hmi-command span {
  font-size: 16px;
  font-weight: 800;
}

.hmi-command small {
  margin-top: 4px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 11px;
}

.hmi-command.start {
  background: linear-gradient(135deg, #16784d, #20a66b);
}

.hmi-command.stop {
  background: linear-gradient(135deg, #8d2631, #d9434e);
}

.hmi-command.neutral {
  background: linear-gradient(135deg, #1c3957, #246c9a);
}

.hmi-command.warn {
  background: linear-gradient(135deg, #8b6518, #d89b22);
}

.main-metrics {
  grid-column: 1 / -1;
}
</style>
