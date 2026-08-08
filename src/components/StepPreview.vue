<template>
  <div class="preview-page">
    <h2>步骤4：预览</h2>
    <p class="step-desc">以下为完整的预算表格，请核对内容。可直接打印或进入导出步骤。</p>

    <div class="table-wrapper" id="budget-table">
      <table class="budget-table">
        <thead>
          <tr class="header-row">
            <th colspan="2" style="width:50%">条目</th>
            <th style="width:25%">月均</th>
            <th style="width:25%">小计</th>
          </tr>
        </thead>
        <tbody>
          <!-- 入账 -->
          <tr class="income-row">
            <td colspan="2" class="bold-label">入账</td>
            <td colspan="2" class="amount-cell merged-amt">￥{{ state.monthlyIncome.toLocaleString() }}</td>
          </tr>

          <!-- 一级类目 -->
          <template v-for="cat in state.categories" :key="cat.id">
            <template v-if="catItemsOrLeaf(cat).length > 0 && catEffectiveMonthly(cat) > 0">
              <!-- 含二级条目的类目 -->
              <template v-if="cat.items.length > 0">
                <tr v-for="(item, i) in cat.items" :key="item.id" :class="[i === 0 ? 'category-row' : 'subitem-row']">
                  <td v-if="i === 0" :rowspan="cat.items.length" class="bold-label cat-name">{{ cat.name }}</td>
                  <td class="sub-name">{{ item.name }}</td>
                  <td class="amount-cell">￥{{ itemMonthly(item).toLocaleString() }}</td>
                  <td v-if="i === 0" :rowspan="cat.items.length" class="amount-cell subtotal-cell">
                    ￥{{ catSubtotal(cat.id).toLocaleString() }}
                  </td>
                </tr>
              </template>
              <!-- 叶子类目（无二级，合并单元格） -->
              <template v-else>
                <tr class="category-row leaf-row">
                  <td colspan="2" class="bold-label cat-name">{{ cat.name }}</td>
                  <td class="amount-cell">￥{{ catEffectiveMonthly(cat).toLocaleString() }}</td>
                  <td class="amount-cell subtotal-cell">￥{{ catSubtotal(cat.id).toLocaleString() }}</td>
                </tr>
              </template>
            </template>
          </template>

          <!-- 结余 -->
          <tr class="balance-row">
            <td colspan="2" class="bold-label">结余</td>
            <td colspan="2" class="amount-cell merged-amt">￥{{ remainingMonthly.toLocaleString() }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 标题（右下角） -->
    <div class="title-area" v-if="titleText">
      <span class="title-text">{{ titleText }}</span>
    </div>

    <div class="step-actions">
      <button class="btn btn-secondary" @click="prevStep">上一步</button>
      <button class="btn btn-primary" @click="nextStep">下一步：导出PDF</button>
    </div>
  </div>
</template>

<script setup>
import {
  state, titleText, totalMonthlyExpense, remainingMonthly, isOverBudget,
  catSubtotal, itemMonthly, catItemsOrLeaf, catEffectiveMonthly,
  prevStep, nextStep,
} from '../stores/budget.js'
</script>

<style scoped>
.preview-page { max-width: 800px; margin: 0 auto; }
h2 { font-size: 18px; margin-bottom: 8px; }
.step-desc { font-size: 13px; color: #666; margin-bottom: 20px; }

.table-wrapper {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow: hidden;
}

.budget-table {
  width: 100%;
  border-collapse: collapse;
  font-family: 'FangSong', '仿宋', 'FZFS', serif;
  font-size: 14px;
}

.budget-table th,
.budget-table td {
  border: 1px solid #222;
  padding: 8px 12px;
  text-align: center;
}

.budget-table thead th {
  font-weight: bold;
  background: #f5f5f0;
  font-size: 14px;
}

.budget-table .header-row th {
  font-weight: bold;
}

.bold-label { font-weight: bold; }

.cat-name { text-align: center; vertical-align: middle; }

.sub-name { text-align: center; }

.amount-cell { text-align: right; font-variant-numeric: tabular-nums; }

.merged-amt { text-align: center; }

.subtotal-cell {  }

/* 入账/结余行的粗体由 bold-label 类控制 */

.title-area {
  text-align: right;
  margin-top: 8px;
  padding-right: 4px;
}

.title-text {
  font-style: italic;
  font-size: 12px;
  color: #555;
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
}
.btn-primary { background: #1a73e8; color: #fff; border-color: #1a73e8; }
.btn-primary:hover { background: #1557b0; }
.btn-secondary { background: #fff; color: #333; }
.btn-secondary:hover { background: #f5f5f5; }
</style>