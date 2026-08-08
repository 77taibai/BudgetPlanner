<template>
  <nav class="step-nav">
    <button
      v-for="(s, i) in steps"
      :key="i"
      :class="['step-btn', { active: state.step === s.step, done: state.step > s.step }]"
      @click="goToStep(s.step)"
    >
      <span class="step-num">{{ s.step }}</span>
      <span class="step-label">{{ s.label }}</span>
    </button>
  </nav>
</template>

<script setup>
import { state, goToStep } from '../stores/budget.js'

const steps = [
  { step: 1, label: '设置入账' },
  { step: 2, label: '设置标题' },
  { step: 3, label: '设置开销' },
  { step: 4, label: '预览' },
  { step: 5, label: '导出PDF' },
]
</script>

<style scoped>
.step-nav {
  display: flex;
  justify-content: center;
  gap: 4px;
  margin-bottom: 24px;
}

.step-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border: 1px solid #ccc;
  background: #fff;
  border-radius: 6px;
  cursor: pointer;
  font-family: inherit;
  font-size: 14px;
  transition: all 0.2s;
}

.step-btn:hover { border-color: #999; }

.step-btn.active {
  background: #1a73e8;
  color: #fff;
  border-color: #1a73e8;
}

.step-btn.done {
  background: #e8f0fe;
  border-color: #1a73e8;
  color: #1a73e8;
}

.step-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  font-size: 12px;
  font-weight: bold;
  background: inherit;
  border: 1px solid currentColor;
}

.step-btn.active .step-num {
  background: #fff;
  color: #1a73e8;
  border-color: #fff;
}

.step-label { font-size: 13px; }

@media print {
  .step-nav { display: none !important; }
}
</style>