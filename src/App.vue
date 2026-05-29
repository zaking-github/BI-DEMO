<script setup lang="ts">
import { computed, h, onMounted, onUnmounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  AlertOutlined,
  BarChartOutlined,
  ClockCircleOutlined,
  ControlOutlined,
  DashboardOutlined,
  ExperimentOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons-vue';
import { useHmiStore } from './composables/useHmiStore';

const route = useRoute();
const router = useRouter();
const store = useHmiStore();
const now = ref(new Date());

let clockTimer: number | undefined;

const menuItems = [
  { key: '/main', label: '主画面', icon: () => h(DashboardOutlined) },
  { key: '/parameters', label: '参数页', icon: () => h(ControlOutlined) },
  { key: '/alarms', label: '报警页', icon: () => h(AlertOutlined) },
  { key: '/trends', label: '趋势图', icon: () => h(BarChartOutlined) },
  { key: '/runtime', label: '累计时间', icon: () => h(ClockCircleOutlined) },
  { key: '/power', label: '电源参数', icon: () => h(ThunderboltOutlined) },
];

const selectedKeys = computed(() => [route.path]);
const running = computed(() => store.pointValue('hp.running') === true);
const activeAlarmCount = computed(() => store.activeAlarms.value.length);

function handleMenuClick({ key }: { key: string }) {
  router.push(key);
}

onMounted(() => {
  store.start();
  clockTimer = window.setInterval(() => {
    now.value = new Date();
  }, 1000);
});

onUnmounted(() => {
  if (clockTimer) {
    window.clearInterval(clockTimer);
  }
});
</script>

<template>
  <a-layout class="app-shell">
    <a-layout-header class="top-bar">
      <div class="brand">
        <ExperimentOutlined />
        <div>
          <strong>热泵工业 BI HMI</strong>
          <span>一期前端演示 / 模拟数据</span>
        </div>
      </div>
      <div class="top-status">
        <a-tag color="green">连接正常</a-tag>
        <a-tag :color="running ? 'processing' : 'default'">
          {{ running ? '设备运行' : '设备停止' }}
        </a-tag>
        <a-tag :color="activeAlarmCount > 0 ? 'error' : 'success'">
          活动报警 {{ activeAlarmCount }}
        </a-tag>
        <a-tag color="gold">DEMO</a-tag>
        <span class="clock">{{ now.toLocaleString('zh-CN', { hour12: false }) }}</span>
      </div>
    </a-layout-header>

    <a-layout>
      <a-layout-sider class="side-nav" width="210">
        <a-menu
          theme="dark"
          mode="inline"
          :selected-keys="selectedKeys"
          :items="menuItems"
          @click="handleMenuClick"
        />
      </a-layout-sider>
      <a-layout-content class="content-area">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>
