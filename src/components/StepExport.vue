<template>
  <div class="export-page">
    <h2>步骤5：导出PDF</h2>
    <p class="step-desc">点击下方按钮，通过浏览器打印功能导出为PDF。</p>

    <div class="export-card">
      <div class="export-icon">📄</div>
      <h3>预算表格已就绪</h3>
      <ul class="check-list">
        <li>✔ 入账金额已设置</li>
        <li>✔ 标题信息已填写</li>
        <li>✔ 开销条目已完成</li>
      </ul>
      <button class="btn btn-primary btn-print" @click="printPage">打印 / 导出PDF</button>
      <p class="hint">在打印对话框中选择「另存为 PDF」即可导出</p>
    </div>

    <!-- 打印专用 - 仅在打印时显示 -->
    <div class="print-only">
      <table class="budget-table">
        <thead>
          <tr class="header-row">
            <th colspan="2" style="width:50%">条目</th>
            <th style="width:25%">月均</th>
            <th style="width:25%">小计</th>
          </tr>
        </thead>
        <tbody>
          <tr class="income-row">
            <td colspan="2" class="bold-label">入账</td>
            <td colspan="2" class="amount-cell merged-amt">￥{{ state.monthlyIncome.toLocaleString() }}</td>
          </tr>
          <template v-for="cat in state.categories" :key="cat.id">
            <template v-if="catItemsOrLeaf(cat).length > 0 && catEffectiveMonthly(cat) > 0">
              <template v-if="cat.items.length > 0">
                <tr v-for="(item, i) in cat.items" :key="item.id" :class="[i === 0 ? 'category-row' : 'subitem-row']">
                  <td v-if="i === 0" :rowspan="cat.items.length" class="bold-label cat-name">{{ cat.name }}</td>
                  <td class="sub-name">{{ item.name }}</td>
                  <td class="amount-cell">￥{{ itemMonthly(item).toLocaleString() }}</td>
                  <td v-if="i === 0" :rowspan="cat.items.length" class="amount-cell subtotal-cell">￥{{ catSubtotal(cat.id).toLocaleString() }}</td>
                </tr>
              </template>
              <template v-else>
                <tr class="category-row leaf-row">
                  <td colspan="2" class="bold-label cat-name">{{ cat.name }}</td>
                  <td class="amount-cell">￥{{ catEffectiveMonthly(cat).toLocaleString() }}</td>
                  <td class="amount-cell subtotal-cell">￥{{ catSubtotal(cat.id).toLocaleString() }}</td>
                </tr>
              </template>
            </template>
          </template>
          <tr class="balance-row">
            <td colspan="2" class="bold-label">结余</td>
            <td colspan="2" class="amount-cell merged-amt">￥{{ remainingMonthly.toLocaleString() }}</td>
          </tr>
        </tbody>
      </table>
      <div class="title-area" v-if="titleText">
        <span class="title-text">{{ titleText }}</span>
      </div>
    </div>

    <div class="step-actions">
      <button class="btn btn-secondary" @click="prevStep">上一步：预览</button>
    </div>
  </div>
</template>

<script setup>
import {
  state, titleText, remainingMonthly,
  catSubtotal, itemMonthly, catItemsOrLeaf, catEffectiveMonthly,
  prevStep,
} from '../stores/budget.js'

function printPage() {
  window.print()
}
</script>

<style scoped>
.export-page { max-width: 520px; margin: 0 auto; }
h2 { font-size: 18px; margin-bottom: 8px; }
.step-desc { font-size: 13px; color: #666; margin-bottom: 24px; }

.export-card {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 32px;
  text-align: center;
}
.export-icon { font-size: 48px; margin-bottom: 12px; }
.export-card h3 { font-size: 16px; margin-bottom: 16px; }
.check-list { list-style: none; text-align: left; display: inline-block; margin-bottom: 24px; }
.check-list li { font-size: 14px; color: #333; padding: 4px 0; }
.btn-print { display: block; width: 100%; padding: 14px; font-size: 16px; }
.hint { font-size: 12px; color: #999; margin-top: 8px; }

/* 仅打印时显示 */
.print-only { display: none; }
.budget-table { width: 100%; border-collapse: collapse; font-family: 'FangSong','仿宋','FZFS',serif; font-size: 14px; }
.budget-table th, .budget-table td { border: 1px solid #222; padding: 8px 12px; text-align: center; }
.budget-table thead th { font-weight: bold; background: #f5f5f0; }
.cat-name { text-align: center; vertical-align: middle; }
.sub-name { text-align: center; }
.amount-cell { text-align: right; font-variant-numeric: tabular-nums; }
.merged-amt { text-align: center; }
.subtotal-cell { }
.bold-label { font-weight: bold; }
.title-area { text-align: right; margin-top: 8px; }
.title-text { font-style: italic; font-size: 12px; color: #555; }

.step-actions { display: flex; justify-content: center; margin-top: 24px; }
.btn { padding: 10px 24px; font-size: 14px; font-family: inherit; border-radius: 6px; border: 1px solid #ccc; cursor: pointer; }
.btn-primary { background: #1a73e8; color: #fff; border-color: #1a73e8; }
.btn-primary:hover { background: #1557b0; }
.btn-secondary { background: #fff; color: #333; }
.btn-secondary:hover { background: #f5f5f5; }

@media print {
  .export-card { display: none; }
  h2, .step-desc { display: none; }
  .step-actions { display: none; }
  .print-only { display: block; }
  .budget-table th, .budget-table td { border-color: #000; }
}
</style>