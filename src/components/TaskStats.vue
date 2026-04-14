<script setup>
import { computed } from 'vue'

const props = defineProps({
  tasks: { type: Array, required: true }
})

const total = computed(() => props.tasks.length)
const completed = computed(() => props.tasks.filter(t => t.completed).length)
const active = computed(() => total.value - completed.value)
const percent = computed(() =>
  total.value === 0 ? 0 : Math.round((completed.value / total.value) * 100)
)
</script>

<template>
  <div class="stats">
    <div class="stat">
      <div class="num">{{ total }}</div>
      <div class="label">Total</div>
    </div>
    <div class="stat">
      <div class="num">{{ active }}</div>
      <div class="label">Active</div>
    </div>
    <div class="stat">
      <div class="num">{{ completed }}</div>
      <div class="label">Completed</div>
    </div>
    <div class="stat progress">
      <div class="num">{{ percent }}%</div>
      <div class="label">Done</div>
      <div class="bar"><div class="fill" :style="{ width: percent + '%' }"></div></div>
    </div>
  </div>
</template>

<style scoped>
.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.stat {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #e1e4e8;
  text-align: center;
  position: relative;
}

.num { font-size: 1.75rem; font-weight: 700; color: #0366d6; }
.label { font-size: 0.8rem; color: #6a737d; text-transform: uppercase; letter-spacing: 0.05em; }

.progress .bar {
  margin-top: 0.5rem;
  height: 4px;
  background: #e1e4e8;
  border-radius: 2px;
  overflow: hidden;
}

.progress .fill {
  height: 100%;
  background: #28a745;
  transition: width 0.3s ease;
}

@media (max-width: 600px) {
  .stats { grid-template-columns: repeat(2, 1fr); }
}
</style>
