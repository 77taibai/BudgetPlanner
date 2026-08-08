<template>
  <div class="step-card">
    <h2>步骤1：设置入账</h2>
    <p class="step-desc">请设置您的月度入账金额和预算周期月份数。</p>

    <div class="form-group">
      <label>月入账金额（￥）</label>
      <input
        type="number"
        min="0"
        v-model.number="state.monthlyIncome"
        placeholder="请输入月入账金额"
      />
    </div>

    <div class="form-group">
      <label>预算周期月份数</label>
      <input
        type="number"
        min="1"
        max="60"
        v-model.number="state.monthsPerYear"
        placeholder="默认为8个月"
      />
      <p class="hint">一年按此月份数计算（不等于12个月时自行设置）</p>
    </div>

    

    <div class="step-actions">
      <button class="btn btn-primary" @click="nextStep">下一步：设置标题</button>
    </div>
  </div>
</template>

<script setup>
import { state, nextStep } from '../stores/budget.js'
</script>

<style scoped>
.step-card {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 28px 32px;
  max-width: 520px;
  margin: 0 auto;
}

h2 { font-size: 18px; margin-bottom: 8px; color: #222; }

.step-desc {
  font-size: 13px;
  color: #666;
  margin-bottom: 24px;
}

.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 6px;
  color: #333;
}

.form-group input {
  width: 100%;
  padding: 8px 12px;
  font-size: 15px;
  font-family: inherit;
  border: 1px solid #ccc;
  border-radius: 4px;
  outline: none;
}

.form-group input:focus {
  border-color: #1a73e8;
  box-shadow: 0 0 0 2px rgba(26,115,232,0.15);
}

.hint {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.summary-row {
  text-align: center;
  font-size: 15px;
  margin: 20px 0;
  padding: 12px;
  background: #f0f7ff;
  border-radius: 4px;
}

.step-actions {
  display: flex;
  justify-content: flex-end;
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

.btn-danger {
  background: #d32f2f;
  color: #fff;
  border-color: #d32f2f;
}

.btn-danger:hover { background: #b71c1c; }
</style>