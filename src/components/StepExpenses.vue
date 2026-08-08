<template>
  <div class="step-card">
    <h2>步骤3：设置开销</h2>
    <p class="step-desc">添加一级类目，然后在类目下添加二级开销条目。</p>

    <!-- 余额状态 -->
    <div :class="['balance-bar', { danger: isOverBudget }]">
      <div class="balance-item">
        <span class="b-label">月入账</span>
        <span class="b-value">￥{{ state.monthlyIncome.toLocaleString() }}</span>
      </div>
      <div class="balance-item">
        <span class="b-label">已用月开销</span>
        <span class="b-value">￥{{ totalMonthlyExpense.toLocaleString() }}</span>
      </div>
      <div class="balance-item">
        <span class="b-label">剩余月额度</span>
        <span class="b-value">￥{{ remainingMonthly.toLocaleString() }}</span>
      </div>
      <div class="balance-warn" v-if="isOverBudget">
        ⚠ 已超出预算 {{ (totalMonthlyExpense - state.monthlyIncome).toLocaleString() }} 元！
      </div>
    </div>

    <!-- 添加一级类目 -->
    <div class="add-cat-row">
      <input
        v-model="newCatName"
        placeholder="输入一级类目名称"
        class="input-sm"
        @keyup.enter="addCategoryFn"
      />
      <button class="btn btn-outline" @click="addCategoryFn">+ 添加一级</button>
    </div>

    <!-- 一级类目列表 -->
    <div class="cat-list" v-if="state.categories.length > 0">
      <div v-for="cat in state.categories" :key="cat.id" class="cat-block">
        <div class="cat-header">
          <span class="cat-name">{{ cat.name }}</span>
          <span class="cat-subtotal">小计：￥{{ catSubtotal(cat.id).toLocaleString() }}</span>
          <button class="btn-sm btn-danger-sm" @click="removeCategory(cat.id)">删除</button>
        </div>

        <div class="item-list" v-if="cat.items.length > 0">
          <div v-for="item in cat.items" :key="item.id" class="item-row">
            <input class="input-xs item-name" v-model="item.name" placeholder="条目名称" />
            <select class="input-xs item-type" v-model="item.calcType">
              <option value="monthly">月</option>
              <option value="daily">日</option>
              <option value="yearly">年</option>
            </select>
            <input class="input-xs item-amt" type="number" min="0" v-model.number="item.amount" placeholder="金额" />
            <span class="item-monthly">= ￥{{ itemMonthly(item).toLocaleString() }}/月</span>
            <button class="btn-sm btn-danger-sm" @click="removeItem(cat.id, item.id)">×</button>
          </div>
        </div>
        <div v-else class="leaf-input">
          <span class="hint">叶子类目（预览时合并单元格）</span>
          <select v-model="cat.leafCalcType" class="input-xs">
            <option value="monthly">月</option>
            <option value="daily">日</option>
            <option value="yearly">年</option>
          </select>
          <input type="number" min="0" v-model.number="cat.leafAmount" placeholder="金额" class="input-xs" />
          <span class="item-monthly">= ￥{{ catEffectiveMonthly(cat).toLocaleString() }}/月</span>
        </div>

        <div class="add-item-row">
          <input v-model="getForm(cat.id).name" placeholder="添加二级条目" class="input-sm" />
          <select v-model="getForm(cat.id).type" class="input-xs">
            <option value="monthly">月</option>
            <option value="daily">日</option>
            <option value="yearly">年</option>
          </select>
          <input type="number" min="0" v-model.number="getForm(cat.id).amount" placeholder="金额" class="input-xs" />
          <button class="btn btn-outline btn-xs" @click="addItemTo(cat.id)">+ 添加</button>
        </div>
      </div>
    </div>

    <div v-else class="empty-hint">
      <p>还没有添加任何开销类目，点击上方按钮添加一级类目。</p>
    </div>

    <div class="step-actions">
      <button class="btn btn-secondary" @click="prevStep">上一步</button>
      <button class="btn btn-primary" @click="nextStep">下一步：预览</button>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import {
  state, totalMonthlyExpense, remainingMonthly, isOverBudget,
  catSubtotal, itemMonthly, catEffectiveMonthly, addCategory, removeCategory,
  addItem, removeItem, prevStep, nextStep,
} from '../stores/budget.js'

const newCatName = ref('')

function addCategoryFn() {
  const name = newCatName.value.trim()
  if (!name) return
  addCategory(name)
  newCatName.value = ''
}

const formData = reactive({})

function getForm(catId) {
  if (!formData[catId]) {
    formData[catId] = { name: '', type: 'monthly', amount: 0 }
  }
  return formData[catId]
}

function addItemTo(catId) {
  const fd = getForm(catId)
  if (!fd.name.trim()) return
  addItem(catId, fd.name.trim(), fd.type, fd.amount)
  fd.name = ''
  fd.type = 'monthly'
  fd.amount = 0
}
</script>

<style scoped>
.step-card { background: #fff; border: 1px solid #ddd; border-radius: 8px; padding: 28px 32px; max-width: 720px; margin: 0 auto; }
h2 { font-size: 18px; margin-bottom: 8px; }
.step-desc { font-size: 13px; color: #666; margin-bottom: 20px; }

.balance-bar {
  display: flex; flex-wrap: wrap; align-items: center; gap: 20px;
  padding: 12px 16px; background: #f0f7ff; border-radius: 6px; margin-bottom: 20px;
}
.balance-bar.danger { background: #fff0f0; border: 1px solid #e53935; }
.balance-item { display: flex; flex-direction: column; gap: 2px; }
.b-label { font-size: 12px; color: #666; }
.b-value { font-size: 16px; font-weight: bold; color: #1a73e8; }
.balance-bar.danger .b-value { color: #d32f2f; }
.balance-warn {
  width: 100%; font-size: 13px; font-weight: bold; color: #d32f2f;
  padding-top: 6px; border-top: 1px solid #ffcdd2;
}

.add-cat-row { display: flex; gap: 8px; margin-bottom: 16px; }
.input-sm { flex: 1; padding: 7px 10px; font-size: 14px; font-family: inherit; border: 1px solid #ccc; border-radius: 4px; outline: none; }
.input-sm:focus { border-color: #1a73e8; }
.input-xs { padding: 5px 8px; font-size: 13px; font-family: inherit; border: 1px solid #ccc; border-radius: 3px; outline: none; }
.input-xs:focus { border-color: #1a73e8; }
.btn { padding: 8px 18px; font-size: 13px; font-family: inherit; border-radius: 4px; border: 1px solid #ccc; cursor: pointer; }
.btn-outline { background: #fff; color: #1a73e8; border-color: #1a73e8; }
.btn-outline:hover { background: #e8f0fe; }
.btn-xs { padding: 5px 12px; font-size: 12px; }

.cat-list { display: flex; flex-direction: column; gap: 12px; margin-bottom: 16px; }
.cat-block { border: 1px solid #e0e0e0; border-radius: 6px; overflow: hidden; }
.cat-header {
  display: flex; align-items: center; gap: 12px;
  padding: 8px 12px; background: #fafaf5; border-bottom: 1px solid #e0e0e0;
}
.cat-name { font-weight: bold; font-size: 15px; flex: 1; }
.cat-subtotal { font-size: 13px; color: #555; }
.btn-sm { padding: 4px 10px; font-size: 12px; font-family: inherit; border-radius: 3px; border: 1px solid #ccc; cursor: pointer; }
.btn-danger-sm { background: #fff; color: #d32f2f; border-color: #ffcdd2; }
.btn-danger-sm:hover { background: #ffebee; }

.item-list { padding: 4px 12px; }
.item-row {
  display: flex; align-items: center; gap: 8px;
  padding: 6px 0; border-bottom: 1px solid #f0f0f0;
}
.item-row:last-child { border-bottom: none; }
.item-name { flex: 2; }
.item-type { width: 60px; }
.item-amt { width: 100px; }
.item-monthly { font-size: 12px; color: #888; white-space: nowrap; }

.item-empty { padding: 8px 12px; }
.leaf-input { display: flex; align-items: center; gap: 8px; padding: 8px 12px; }
.hint { font-size: 12px; color: #aaa; font-style: italic; }

.add-item-row {
  display: flex; gap: 6px; padding: 8px 12px;
  background: #fafafa; border-top: 1px solid #e0e0e0;
}

.empty-hint { text-align: center; padding: 32px 0; color: #999; }

.step-actions { display: flex; justify-content: space-between; margin-top: 24px; }
.btn-primary { background: #1a73e8; color: #fff; border-color: #1a73e8; }
.btn-primary:hover { background: #1557b0; }
.btn-secondary { background: #fff; color: #333; }
.btn-secondary:hover { background: #f5f5f5; }
</style>",
  "file_path": "D:\\Work\\web\\预算\\src\\components\\StepExpenses.vue"}