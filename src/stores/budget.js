import { reactive, computed } from 'vue'

let nextCatId = 1
let nextItemId = 1

export const state = reactive({
  step: 1,
  monthlyIncome: 0,
  monthsPerYear: 8,
  title: {
    year: new Date().getFullYear(),
    period: 1,
    version: 1,
  },
  categories: [],
})

export const titleText = computed(() => {
  const t = state.title
  if (!t.year || !t.period || !t.version) return ''
  const label = `${t.year}年${t.period}期预算第${t.version}版`
  const code = `${t.year}-${t.period}-${t.version}`
  return `${label} ${code}`
})

export const totalMonthlyExpense = computed(() =>
  state.categories.reduce((sum, cat) => sum + catSubtotal(cat.id), 0)
)

export const remainingMonthly = computed(() =>
  Math.max(0, state.monthlyIncome - totalMonthlyExpense.value)
)

export const isOverBudget = computed(() =>
  state.monthlyIncome > 0 && totalMonthlyExpense.value > state.monthlyIncome
)

export function catSubtotal(catId) {
  const cat = state.categories.find(c => c.id === catId)
  if (!cat) return 0
  return catEffectiveMonthly(cat)
}

export function itemMonthly(item) {
  if (item.calcType === 'daily') return item.amount * 30
  if (item.calcType === 'yearly') return item.amount / state.monthsPerYear
  return item.amount // monthly
}

export function addCategory(name) {
  state.categories.push({ id: nextCatId++, name, items: [], leafAmount: 0, leafCalcType: 'monthly' })
}

export function updateLeaf(catId, fields) {
  const cat = state.categories.find(c => c.id === catId)
  if (!cat) return
  if (fields.leafAmount !== undefined) cat.leafAmount = Number(fields.leafAmount) || 0
  if (fields.leafCalcType) cat.leafCalcType = fields.leafCalcType
}

export function catItemsOrLeaf(cat) {
  // Returns the items array if non-empty, otherwise a synthetic single item from leaf data
  if (cat.items.length > 0) return cat.items
  if (cat.leafAmount > 0) {
    return [{ id: '__leaf__', name: cat.name, calcType: cat.leafCalcType, amount: cat.leafAmount }]
  }
  return []
}

export function catEffectiveMonthly(cat) {
  const items = catItemsOrLeaf(cat)
  return items.reduce((sum, item) => sum + itemMonthly(item), 0)
}

export function removeCategory(catId) {
  const idx = state.categories.findIndex(c => c.id === catId)
  if (idx !== -1) state.categories.splice(idx, 1)
}

export function addItem(catId, name, calcType, amount) {
  const cat = state.categories.find(c => c.id === catId)
  if (!cat) return
  cat.items.push({ id: nextItemId++, name, calcType, amount: Number(amount) || 0 })
}

export function updateItem(itemId, fields) {
  for (const cat of state.categories) {
    const item = cat.items.find(i => i.id === itemId)
    if (item) {
      Object.assign(item, fields)
      if (fields.amount !== undefined) item.amount = Number(fields.amount) || 0
      return
    }
  }
}

export function removeItem(catId, itemId) {
  const cat = state.categories.find(c => c.id === catId)
  if (!cat) return
  const idx = cat.items.findIndex(i => i.id === itemId)
  if (idx !== -1) cat.items.splice(idx, 1)
}

export function nextStep() {
  if (state.step < 5) state.step++
}

export function prevStep() {
  if (state.step > 1) state.step--
}

export function goToStep(n) {
  state.step = n
}

export function formatYuan(n) {
  return '￥' + (Number(n || 0).toLocaleString())
}