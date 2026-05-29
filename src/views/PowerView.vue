<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import * as echarts from 'echarts';
import MetricCard from '../components/hmi/MetricCard.vue';
import { useHmiStore } from '../composables/useHmiStore';

const store = useHmiStore();
const chartEl = ref<HTMLDivElement>();
let chart: echarts.ECharts | undefined;

const powerIds = ['power.voltage', 'power.current', 'power.activePower', 'power.frequency', 'power.factor', 'power.energy'];
const sampleCount = computed(() => store.trendSamples.value.length);

function renderChart() {
  if (!chart) {
    return;
  }
  const samples = store.trendSamples.value;
  chart.setOption({
    color: ['#45c6ff'],
    tooltip: { trigger: 'axis' },
    grid: { left: 46, right: 18, top: 24, bottom: 36 },
    xAxis: {
      type: 'category',
      data: samples.map((item) => new Date(item.time).toLocaleTimeString('zh-CN', { hour12: false })),
      axisLabel: { color: '#8fa9c0' },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#8fa9c0' },
      splitLine: { lineStyle: { color: 'rgba(110, 160, 210, 0.14)' } },
    },
    series: [{ name: '有功功率', type: 'line', smooth: true, showSymbol: false, data: samples.map((item) => item.activePower) }],
  });
}

watch(sampleCount, renderChart);

onMounted(async () => {
  await nextTick();
  if (chartEl.value) {
    chart = echarts.init(chartEl.value);
    renderChart();
    window.addEventListener('resize', renderChart);
  }
});

onUnmounted(() => {
  window.removeEventListener('resize', renderChart);
  chart?.dispose();
});
</script>

<template>
  <div class="page-grid">
    <section class="panel">
      <div class="panel-header">
        <h2 class="panel-title">电源参数</h2>
        <a-tag color="processing">实时刷新</a-tag>
      </div>
      <div class="panel-body">
        <div class="metric-grid">
          <MetricCard v-for="id in powerIds" :key="id" :point="store.point(id)" accent="blue" />
        </div>
      </div>
    </section>

    <section class="panel">
      <div class="panel-header">
        <h2 class="panel-title">功率趋势</h2>
      </div>
      <div class="panel-body">
        <div ref="chartEl" class="power-chart" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.power-chart {
  height: 360px;
}
</style>
