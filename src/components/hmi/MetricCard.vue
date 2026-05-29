<script setup lang="ts">
import type { HmiPoint } from '../../domain/points';

defineProps<{
  point: HmiPoint;
  accent?: 'blue' | 'green' | 'orange' | 'red';
}>();
</script>

<template>
  <div class="metric-card" :class="`metric-${accent ?? 'blue'}`">
    <div class="metric-head">
      <span class="metric-name">{{ point.name }}</span>
      <span class="metric-light" :class="{ good: point.quality === 'good' }" />
    </div>
    <div class="metric-value">
      <span>{{ point.value }}</span>
      <small v-if="point.unit">{{ point.unit }}</small>
    </div>
    <div class="metric-foot">
      <span>质量 {{ point.quality === 'good' ? '正常' : point.quality }}</span>
      <span>{{ new Date(point.updatedAt).toLocaleTimeString('zh-CN', { hour12: false }) }}</span>
    </div>
  </div>
</template>

<style scoped>
.metric-card {
  position: relative;
  min-height: 98px;
  padding: 12px 12px 10px;
  overflow: hidden;
  border: 1px solid rgba(111, 146, 178, 0.28);
  border-radius: 6px;
  background:
    linear-gradient(180deg, rgba(21, 39, 57, 0.98), rgba(9, 20, 32, 0.98)),
    #0c1c31;
}

.metric-card::before {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  content: "";
  background: var(--metric-color);
}

.metric-card::after {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 44px;
  height: 44px;
  content: "";
  border: 1px solid color-mix(in srgb, var(--metric-color), transparent 55%);
  border-radius: 999px;
  opacity: 0.22;
}

.metric-blue {
  --metric-color: #4fc3ff;
}

.metric-green {
  --metric-color: #35d07f;
}

.metric-orange {
  --metric-color: #ffb55a;
}

.metric-red {
  --metric-color: #ff5f57;
}

.metric-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.metric-name {
  color: #a1b5c7;
  font-size: 13px;
  font-weight: 650;
}

.metric-light {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: #6b7886;
}

.metric-light.good {
  background: #35d07f;
  box-shadow: 0 0 12px rgba(53, 208, 127, 0.75);
}

.metric-value {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-top: 9px;
  color: #f4fbff;
  font-variant-numeric: tabular-nums;
}

.metric-value span {
  font-size: 28px;
  font-weight: 800;
  line-height: 1;
}

.metric-value small {
  color: #8ea8bf;
  font-size: 12px;
}

.metric-foot {
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  color: #6f879d;
  font-size: 12px;
}
</style>
