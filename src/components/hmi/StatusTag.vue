<script setup lang="ts">
defineProps<{
  active: boolean;
  activeText?: string;
  inactiveText?: string;
}>();
</script>

<template>
  <span class="status-tag" :class="{ active }">
    <i />
    {{ active ? activeText ?? '运行' : inactiveText ?? '停止' }}
  </span>
</template>

<style scoped>
.status-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 24px;
  padding: 0 9px;
  border: 1px solid rgba(127, 151, 174, 0.28);
  border-radius: 4px;
  background: rgba(6, 15, 24, 0.64);
  color: #9db0c1;
  font-size: 12px;
  font-weight: 700;
}

.status-tag i {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: #718093;
}

.status-tag.active {
  color: #58dfa0;
}

.status-tag.active i {
  background: #35d07f;
  box-shadow: 0 0 12px rgba(53, 208, 127, 0.75);
}
</style>
