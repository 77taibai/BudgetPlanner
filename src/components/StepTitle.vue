<template>
  <div class="step-card">
    <h2>步骤2：设置标题</h2>
    <p class="step-desc">设置显示在预算表格右下角的标题信息。</p>

    <div class="form-row">
      <div class="form-group">
        <label>年份</label>
        <input type="number" min="2000" max="2100" v-model.number="state.title.year" />
      </div>
      <div class="form-group">
        <label>期数</label>
        <input type="number" min="1" v-model.number="state.title.period" placeholder="如 1、2、3" />
      </div>
      <div class="form-group">
        <label>版本</label>
        <input type="number" min="1" v-model.number="state.title.version" />
      </div>
    </div>

    <div class="title-preview" v-if="titleText">
      <span class="label">标题预览：</span>
      <span class="preview-text">{{ titleText }}</span>
    </div>

    <div class="step-actions">
      <button class="btn btn-secondary" @click="prevStep">上一步</button>
      <button class="btn btn-primary" @click="nextStep">下一步：设置开销</button>
    </div>
  </div>
</template>

<script setup>
import { state, titleText, prevStep, nextStep } from '../stores/budget.js'
</script>

<style scoped>
.step-card {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 28px 32px;
  max-width: 620px;
  margin: 0 auto;
}

h2 { font-size: 18px; margin-bottom: 8px; color: #222; }
.step-desc { font-size: 13px; color: #666; margin-bottom: 24px; }

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
}

.form-group { margin-bottom: 18px; }

.form-group label {
  display: block;
  font-size: 13px;
  font-weight: bold;
  margin-bottom: 4px;
  color: #333;
}

.form-group input {
  width: 100%;
  padding: 8px 10px;
  font-size: 14px;
  font-family: inherit;
  border: 1px solid #ccc;
  border-radius: 4px;
  outline: none;
}

.form-group input:focus {
  border-color: #1a73e8;
  box-shadow: 0 0 0 2px rgba(26,115,232,0.15);
}

.title-preview {
  text-align: center;
  padding: 12px;
  background: #f9f9f5;
  border: 1px dashed #ccc;
  border-radius: 4px;
  margin-bottom: 8px;
}

.label { font-size: 13px; color: #888; }
.preview-text {
  font-style: italic;
  font-size: 13px;
}

.step-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 24px;
}

.btn {
  padding: 10px 24px;
  font-size: 14px;
  font-family: inherit;
  border-radius: 6px;
  border: 1px solid #ccc;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary {
  background: #1a73e8;
  color: #fff;
  border-color: #1a73e8;
}

.btn-primary:hover { background: #1557b0; }

.btn-secondary {
  background: #fff;
  color: #333;
}

.btn-secondary:hover { background: #f5f5f5; }
</style>