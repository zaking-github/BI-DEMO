<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import * as echarts from 'echarts';
import { useHmiStore } from '../composables/useHmiStore';

const store = useHmiStore();
const chartEl = ref<HTMLDivElement>();
const selected = ref(['outletTemp', 'returnTemp', 'tankLevel', 'pressure', 'activePower']);
let chart: echarts.ECharts | undefined;

const options = [
  { label: '出水温度', value: 'outletTemp' },
  { label: '回水温度', value: 'returnTemp' },
  { label: '水箱液位', value: 'tankLevel' },
  { label: '供水压力', value: 'pressure' },
  { label: '有功功率', value: 'activePower' },
];

const seriesMap = {
  outletTemp: '出水温度',
  returnTemp: '回水温度',
  tankLevel: '水箱液位',
  pressure: '供水压力',
  activePower: '有功功率',
};

const sampleCount = computed(() => store.trendSamples.value.length);

function renderChart() {
  if (!chart) {
    return;
  }
  const samples = store.trendSamples.value;
  chart.setOption({
    backgroundColor: 'transparent',
    color: ['#ff8a65', '#4fc3f7', '#58d68d', '#ffd166', '#b39ddb'],
    tooltip: { trigger: 'axis' },
    legend: { textStyle: { color: '#b8cee3' } },
    grid: { left: 46, right: 24, top: 44, bottom: 42 },
    xAxis: {
      type: 'category',
      data: samples.map((item) => new Date(item.time).toLocaleTimeString('zh-CN', { hour12: false })),
      axisLabel: { color: '#8fa9c0' },
      axisLine: { lineStyle: { color: '#31506d' } },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#8fa9c0' },
      splitLine: { lineStyle: { color: 'rgba(110, 160, 210, 0.14)' } },
    },
    series: selected.value.map((key) => ({
      name: seriesMap[key as keyof typeof seriesMap],
      type: 'line',
      smooth: true,
      showSymbol: false,
      data: samples.map((item) => item[key as keyof typeof item]),
    })),
  });
}

watch([sampleCount, selected], renderChart, { deep: true });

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
        <h2 class="panel-title">实时趋势</h2>
        <a-checkbox-group v-model:value="selected" :options="options" />
      </div>
      <div class="panel-body">
        <div ref="chartEl" class="trend-chart" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.trend-chart {
  width: 100%;
  height: 560px;
}
</style>
