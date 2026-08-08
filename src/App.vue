<template>
  <div class="app">
    <header class="app-header">
      <h1>预算规划系统</h1>
      <StepNav />
    </header>
    <main class="app-main">
      <StepIncome v-if="state.step === 1" />
      <StepTitle v-if="state.step === 2" />
      <StepExpenses v-if="state.step === 3" />
      <StepPreview v-if="state.step === 4" />
      <StepExport v-if="state.step === 5" />
    </main>
  </div>
</template>

<script setup>
import { state } from './stores/budget.js'
import StepNav from './components/StepNav.vue'
import StepIncome from './components/StepIncome.vue'
import StepTitle from './components/StepTitle.vue'
import StepExpenses from './components/StepExpenses.vue'
import StepPreview from './components/StepPreview.vue'
import StepExport from './components/StepExport.vue'
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: 'FangSong', '仿宋', 'FZFS', serif;
  background: #f5f5f0;
  color: #222;
}

.app {
  max-width: 960px;
  margin: 0 auto;
  padding: 24px 20px 60px;
}

.app-header h1 {
  text-align: center;
  font-size: 22px;
  font-weight: bold;
  letter-spacing: 4px;
  color: #333;
  margin-bottom: 16px;
}

@media print {
  body { background: #fff; }
  .app-header h1 { display: none; }
  .step-nav { display: none; }
  .step-card { border: none; box-shadow: none; padding: 0; }
  .preview-page { max-width: 100%; }
  .step-actions { display: none; }
  .export-card .btn-print { display: none; }
  .export-card .hint { display: none; }
  .export-card .check-list { display: none; }
  .export-icon { display: none; }
  .export-card h3 { display: none; }
  .export-card { border: none; padding: 0; }
  .step-desc { display: none; }
  h2 { display: none; }
  .add-cat-row { display: none; }
  .cat-block { border: none; }
  .cat-header .btn-sm { display: none; }
  .add-item-row { display: none; }
  .item-row .btn-sm { display: none; }
  .leaf-input { display: none; }
  .item-empty { display: none; }
  .empty-hint { display: none; }
  .balance-bar { display: none; }
  .table-wrapper { border: none; }
  .budget-table th,
  .budget-table td { border-color: #000; }
}
</style>