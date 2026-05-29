<script setup lang="ts">
import { computed } from 'vue';
import { useHmiStore } from '../../composables/useHmiStore';

const store = useHmiStore();

const running = computed(() => store.pointValue('hp.running') === true);
const circulation = computed(() => store.pointValue('pump.circulation') === true);
const supplyValve = computed(() => store.pointValue('valve.supply') === true);
const returnValve = computed(() => store.pointValue('valve.return') === true);

function value(id: string) {
  const point = store.point(id);
  return `${point.value}${point.unit ?? ''}`;
}
</script>

<template>
  <div class="diagram-wrap">
    <svg viewBox="0 0 1000 500" role="img" aria-label="热泵系统工艺流程图">
      <defs>
        <linearGradient id="canvasBg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="#0c1c2b" />
          <stop offset="100%" stop-color="#07111c" />
        </linearGradient>
        <linearGradient id="unitBody" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="#1d3a56" />
          <stop offset="100%" stop-color="#0d1a28" />
        </linearGradient>
        <linearGradient id="tankShell" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stop-color="#142434" />
          <stop offset="46%" stop-color="#20394f" />
          <stop offset="100%" stop-color="#071019" />
        </linearGradient>
        <linearGradient id="tankWater" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stop-color="#3fc6df" />
          <stop offset="100%" stop-color="#1b7f9e" />
        </linearGradient>
        <filter id="softGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="dropShadow">
          <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#000000" flood-opacity="0.35" />
        </filter>
        <pattern id="fineGrid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0 H0 V28" fill="none" stroke="rgba(118,150,178,0.08)" stroke-width="1" />
        </pattern>
      </defs>

      <rect x="22" y="20" width="956" height="456" rx="10" class="canvas" />
      <rect x="44" y="42" width="912" height="412" rx="6" class="grid-layer" />
      <path fill="none" d="M58 62 H156 M58 62 V132 M942 62 H844 M942 62 V132 M58 434 H156 M58 434 V364 M942 434 H844 M942 434 V364" class="corner-mark" />

      <g class="pipe-base">
        <path fill="none" d="M238 208 H432 V136 H670" />
        <path fill="none" d="M690 300 H432 V356 H238" />
        <path fill="none" d="M716 136 H860 V300 H716" />
        <path fill="none" d="M238 284 H136 V410 H842 V326" />
      </g>
      <g class="pipe-flow">
        <path fill="none" class="hot" :class="{ running }" d="M238 208 H432 V136 H670" />
        <path fill="none" class="cold" :class="{ running }" d="M690 300 H432 V356 H238" />
        <path fill="none" class="hot" :class="{ running }" d="M716 136 H860 V300 H716" />
        <path fill="none" class="cold" :class="{ running }" d="M238 284 H136 V410 H842 V326" />
      </g>

      <g class="equipment heat-pump" :class="{ running }" filter="url(#dropShadow)">
        <rect x="70" y="148" width="174" height="164" rx="9" class="equipment-body" />
        <rect x="82" y="162" width="150" height="30" rx="5" class="equipment-head" />
        <text x="157" y="184" text-anchor="middle" class="equipment-title">空气源热泵</text>
        <rect x="92" y="208" width="84" height="84" rx="6" class="fan-panel" />
        <circle cx="134" cy="250" r="35" class="fan-ring" />
        <path fill="none" d="M134 215 V285 M99 250 H169 M109 225 L159 275 M159 225 L109 275" class="fan-blade" />
        <rect x="190" y="215" width="26" height="56" rx="4" class="status-strip" />
        <text x="157" y="300" text-anchor="middle" class="state-text">{{ running ? 'RUN' : 'STOP' }}</text>
      </g>

      <g class="tank" filter="url(#dropShadow)">
        <rect x="686" y="82" width="104" height="294" rx="50" class="tank-shadow" />
        <rect x="692" y="88" width="92" height="282" rx="44" class="tank-shell" />
        <clipPath id="tankClip"><rect x="692" y="88" width="92" height="282" rx="44" /></clipPath>
        <rect
          x="692"
          :y="370 - Number(store.pointValue('tank.level')) * 2.82"
          width="92"
          :height="Number(store.pointValue('tank.level')) * 2.82"
          clip-path="url(#tankClip)"
          class="tank-water"
        />
        <path fill="none" d="M712 112 V342" class="tank-highlight" />
        <g class="tank-ticks">
          <path fill="none" d="M794 134 H810 M794 190 H804 M794 246 H810 M794 302 H804" />
        </g>
        <text x="738" y="72" text-anchor="middle" class="equipment-title">保温水箱</text>
        <text x="738" y="242" text-anchor="middle" class="tank-value">{{ value('tank.level') }}</text>
        <text x="738" y="268" text-anchor="middle" class="tank-caption">LEVEL</text>
      </g>

      <g class="valve" :class="{ open: supplyValve }" transform="translate(552 112)">
        <path fill="none" class="flange" d="M-18 24 H8 M80 24 H106" />
        <rect x="30" y="-4" width="28" height="18" rx="4" class="actuator" />
        <path class="valve-body" d="M0 0 L44 24 L0 48 Z M88 0 L44 24 L88 48 Z" />
        <path fill="none" class="stem" d="M44 14 V34" />
        <text x="44" y="-12" text-anchor="middle">供水阀</text>
      </g>

      <g class="valve" :class="{ open: returnValve }" transform="translate(552 332)">
        <path fill="none" class="flange" d="M-18 24 H8 M80 24 H106" />
        <path class="valve-body" d="M0 0 L44 24 L0 48 Z M88 0 L44 24 L88 48 Z" />
        <path fill="none" class="stem" d="M44 14 V34" />
        <text x="44" y="68" text-anchor="middle">回水阀</text>
      </g>

      <g class="pump" :class="{ running: circulation }" transform="translate(408 324)">
        <circle cx="36" cy="36" r="36" class="pump-housing" />
        <circle cx="36" cy="36" r="27" class="pump-inner" />
        <path d="M24 18 L58 36 L24 54 Z" class="impeller" />
        <text x="36" y="86" text-anchor="middle">循环泵</text>
      </g>

      <g class="pump" :class="{ running }" transform="translate(818 276)">
        <circle cx="36" cy="36" r="36" class="pump-housing" />
        <circle cx="36" cy="36" r="27" class="pump-inner" />
        <path d="M24 18 L58 36 L24 54 Z" class="impeller" />
        <text x="36" y="86" text-anchor="middle">供水泵</text>
      </g>

      <g class="tag tag-hot" transform="translate(280 172)">
        <rect width="152" height="30" rx="5" />
        <text x="12" y="20">TT-101 出水 {{ value('hp.outletTemp') }}</text>
      </g>
      <g class="tag tag-cold" transform="translate(270 318)">
        <rect width="154" height="30" rx="5" />
        <text x="12" y="20">TT-102 回水 {{ value('hp.returnTemp') }}</text>
      </g>
      <g class="tag tag-info" transform="translate(820 104)">
        <rect width="134" height="54" rx="5" />
        <text x="12" y="21">PT-201 {{ value('water.pressure') }}</text>
        <text x="12" y="43">FT-201 {{ value('water.flow') }}</text>
      </g>
      <g class="tag tag-info" transform="translate(70 424)">
        <rect width="210" height="46" rx="5" />
        <text x="12" y="19">FM-301 累计 {{ value('water.total') }}</text>
        <text x="12" y="39">EP-401 功率 {{ value('power.activePower') }}</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.diagram-wrap {
  overflow: hidden;
  border-radius: 8px;
  background: #06101a;
}

svg {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 2 / 1;
}

.canvas {
  fill: url(#canvasBg);
  stroke: rgba(113, 143, 171, 0.32);
}

.grid-layer {
  fill: url(#fineGrid);
  stroke: rgba(113, 143, 171, 0.12);
}

.corner-mark {
  fill: none;
  stroke: rgba(76, 199, 255, 0.28);
  stroke-width: 1.4;
}

.pipe-base path {
  fill: none;
  stroke: #122b3f;
  stroke-width: 18;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pipe-flow path {
  fill: none;
  stroke: #39546b;
  stroke-width: 10;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pipe-flow path.running {
  stroke-dasharray: 16 12;
  animation: pipe-flow 1.5s linear infinite;
  filter: url(#softGlow);
}

.pipe-flow .hot.running {
  stroke: #ff7658;
}

.pipe-flow .cold.running {
  stroke: #48d3f6;
}

.equipment-body {
  fill: url(#unitBody);
  stroke: #5f85a5;
  stroke-width: 1.6;
}

.heat-pump.running .equipment-body {
  stroke: #35d07f;
  filter: url(#softGlow);
}

.equipment-head,
.fan-panel {
  fill: rgba(4, 12, 20, 0.45);
  stroke: rgba(129, 171, 206, 0.36);
}

.equipment-title,
.pump text,
.valve text {
  fill: #e3f0fb;
  font-size: 17px;
  font-weight: 800;
}

.fan-ring {
  fill: rgba(6, 18, 30, 0.88);
  stroke: #9dccf3;
  stroke-width: 2.4;
}

.fan-blade {
  stroke: #9dccf3;
  stroke-width: 4;
  transform-box: fill-box;
  transform-origin: center;
}

.heat-pump.running .fan-blade,
.pump.running .impeller {
  animation: spin 1.5s linear infinite;
}

.status-strip {
  fill: rgba(53, 208, 127, 0.2);
  stroke: rgba(53, 208, 127, 0.46);
}

.state-text {
  fill: #eef7ff;
  font-size: 15px;
  font-weight: 850;
}

.tank-shadow {
  fill: rgba(0, 0, 0, 0.24);
}

.tank-shell {
  fill: url(#tankShell);
  stroke: #6f879a;
  stroke-width: 1.8;
}

.tank-water {
  fill: url(#tankWater);
}

.tank-highlight {
  fill: none;
  stroke: rgba(255, 255, 255, 0.22);
  stroke-width: 5;
  stroke-linecap: round;
}

.tank-ticks path {
  stroke: rgba(190, 220, 240, 0.38);
  stroke-width: 2;
}

.tank-value {
  fill: #ffffff;
  font-size: 26px;
  font-weight: 850;
}

.tank-caption {
  fill: #c9d8e4;
  font-size: 11px;
  font-weight: 800;
}

.pump-housing {
  fill: #0c1c2b;
  stroke: #7895ad;
  stroke-width: 2;
}

.pump.running .pump-housing {
  stroke: #35d07f;
  filter: url(#softGlow);
}

.pump-inner {
  fill: #17283a;
  stroke: rgba(170, 202, 228, 0.32);
}

.impeller {
  fill: #a6b7c7;
  transform-box: fill-box;
  transform-origin: center;
}

.valve .flange,
.valve .stem {
  fill: none;
  stroke: rgba(180, 205, 225, 0.5);
  stroke-width: 4;
  stroke-linecap: round;
}

.valve .actuator {
  fill: #14283b;
  stroke: rgba(180, 205, 225, 0.4);
}

.valve-body {
  fill: #8a9bad;
  stroke: rgba(5, 12, 18, 0.55);
  stroke-width: 1.4;
}

.valve.open .valve-body {
  fill: #32d487;
}

.tag rect {
  stroke-width: 1;
}

.tag text {
  fill: #d8e7f3;
  font-size: 14px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.tag-hot rect {
  fill: rgba(68, 31, 25, 0.72);
  stroke: rgba(255, 118, 88, 0.34);
}

.tag-cold rect {
  fill: rgba(21, 54, 72, 0.72);
  stroke: rgba(72, 211, 246, 0.34);
}

.tag-info rect {
  fill: rgba(8, 20, 32, 0.72);
  stroke: rgba(137, 172, 199, 0.3);
}

@keyframes pipe-flow {
  to {
    stroke-dashoffset: -28;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
