<script setup lang="ts">
import { reactive } from 'vue';
import { Modal, message } from 'ant-design-vue';
import { useHmiStore } from '../composables/useHmiStore';

const store = useHmiStore();

const formState = reactive({
  targetTemp: Number(store.pointValue('hp.targetTemp')),
  tankHighLimit: Number(store.pointValue('tank.highLimit')),
  tankLowLimit: Number(store.pointValue('tank.lowLimit')),
});

function submit() {
  Modal.confirm({
    title: '确认写入参数？',
    content: '当前为前端模拟写入，不会下发真实 PLC 或网关。',
    okText: '写入',
    cancelText: '取消',
    onOk() {
      store.applyParameters({
        'hp.targetTemp': formState.targetTemp,
        'tank.highLimit': formState.tankHighLimit,
        'tank.lowLimit': formState.tankLowLimit,
      });
      message.success('参数已模拟写入');
    },
  });
}
</script>

<template>
  <div class="page-grid parameter-grid">
    <section class="panel">
      <div class="panel-header">
        <h2 class="panel-title">运行参数</h2>
        <a-tag color="gold">模拟写入</a-tag>
      </div>
      <div class="panel-body">
        <a-form layout="vertical" :model="formState">
          <a-row :gutter="16">
            <a-col :span="8">
              <a-form-item label="目标出水温度">
                <a-input-number v-model:value="formState.targetTemp" :min="35" :max="65" :step="0.5" addon-after="°C" style="width: 100%" />
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item label="水箱液位高限">
                <a-input-number v-model:value="formState.tankHighLimit" :min="60" :max="98" addon-after="%" style="width: 100%" />
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item label="水箱液位低限">
                <a-input-number v-model:value="formState.tankLowLimit" :min="5" :max="45" addon-after="%" style="width: 100%" />
              </a-form-item>
            </a-col>
          </a-row>
          <a-space>
            <a-button type="primary" @click="submit">写入参数</a-button>
            <a-button @click="store.toggleMode">切换自动/手动</a-button>
          </a-space>
        </a-form>
      </div>
    </section>

    <section class="panel">
      <div class="panel-header">
        <h2 class="panel-title">当前点位</h2>
      </div>
      <div class="panel-body">
        <a-descriptions bordered :column="3" size="small">
          <a-descriptions-item label="运行模式">{{ store.pointValue('hp.mode') }}</a-descriptions-item>
          <a-descriptions-item label="压缩机频率">{{ store.pointValue('hp.frequency') }} Hz</a-descriptions-item>
          <a-descriptions-item label="出水温度">{{ store.pointValue('hp.outletTemp') }} °C</a-descriptions-item>
          <a-descriptions-item label="回水温度">{{ store.pointValue('hp.returnTemp') }} °C</a-descriptions-item>
          <a-descriptions-item label="供水压力">{{ store.pointValue('water.pressure') }} MPa</a-descriptions-item>
          <a-descriptions-item label="水箱液位">{{ store.pointValue('tank.level') }} %</a-descriptions-item>
        </a-descriptions>
      </div>
    </section>

    <section class="panel">
      <div class="panel-header">
        <h2 class="panel-title">操作记录</h2>
      </div>
      <div class="panel-body">
        <a-list size="small" :data-source="store.operations.value.slice(0, 8)">
          <template #renderItem="{ item }">
            <a-list-item>
              <a-list-item-meta :title="`${item.action} - ${item.result}`" :description="`${new Date(item.createdAt).toLocaleString()} / ${item.note}`" />
            </a-list-item>
          </template>
        </a-list>
      </div>
    </section>
  </div>
</template>

<style scoped>
.parameter-grid {
  grid-template-columns: 1fr;
}
</style>
