<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'

const props = defineProps({
  task: { type: Object, required: true }
})

const emit = defineEmits(['toggle', 'delete'])

// Focus Mode (Pomodoro) — 25 minutes
const POMODORO_SECONDS = 25 * 60
const secondsLeft = ref(POMODORO_SECONDS)
const isRunning = ref(false)
let intervalId = null

const formattedTime = computed(() => {
  const m = Math.floor(secondsLeft.value / 60).toString().padStart(2, '0')
  const s = (secondsLeft.value % 60).toString().padStart(2, '0')
  return `${m}:${s}`
})

function startFocus() {
  if (isRunning.value) return
  isRunning.value = true
  intervalId = setInterval(() => {
    secondsLeft.value--
    if (secondsLeft.value <= 0) {
      stopFocus()
      secondsLeft.value = POMODORO_SECONDS
      alert(`Pomodoro complete for: ${props.task.title}`)
    }
  }, 1000)
}

function stopFocus() {
  isRunning.value = false
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
}

function resetFocus() {
  stopFocus()
  secondsLeft.value = POMODORO_SECONDS
}

onBeforeUnmount(() => stopFocus())

const priorityClass = computed(() => `priority-${props.task.priority.toLowerCase()}`)
</script>

<template>
  <li class="item" :class="{ done: task.completed }">
    <input
      type="checkbox"
      :checked="task.completed"
      @change="emit('toggle', task.id)"
    />

    <div class="body">
      <div class="title-row">
        <span class="title" :class="{ strike: task.completed }">{{ task.title }}</span>
        <span class="badge" :class="priorityClass">{{ task.priority }}</span>
        <span class="category">{{ task.category }}</span>
      </div>

      <div v-if="isRunning || secondsLeft !== 1500" class="timer" :class="{ active: isRunning }">
        🍅 {{ formattedTime }}
      </div>
    </div>

    <div class="actions">
      <button
        v-if="!isRunning"
        class="focus-btn"
        @click="startFocus"
        :disabled="task.completed"
        title="Start 25-minute Pomodoro"
      >
        Focus
      </button>
      <button v-else class="stop-btn" @click="stopFocus">Pause</button>
      <button
        v-if="secondsLeft !== 1500 && !isRunning"
        class="reset-btn"
        @click="resetFocus"
      >
        Reset
      </button>
      <button class="delete-btn" @click="emit('delete', task.id)">✕</button>
    </div>
  </li>
</template>

<style scoped>
.item {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.9rem 1rem;
  background: white;
  border: 1px solid #e1e4e8;
  border-radius: 8px;
  margin-bottom: 0.5rem;
  transition: all 0.15s;
}

.item:hover { border-color: #0366d6; }
.item.done { background: #f6f8fa; opacity: 0.75; }

input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #0366d6;
}

.body { flex: 1; min-width: 0; }

.title-row {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.title { font-weight: 500; }
.strike { text-decoration: line-through; color: #6a737d; }

.badge {
  font-size: 0.75rem;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
  font-weight: 600;
}

.priority-high { background: #ffd7d5; color: #86181d; }
.priority-medium { background: #fff1c1; color: #735c0f; }
.priority-low { background: #dcffe4; color: #165c26; }

.category {
  font-size: 0.8rem;
  color: #6a737d;
  font-style: italic;
}

.timer {
  font-size: 0.85rem;
  color: #6a737d;
  margin-top: 0.3rem;
  font-variant-numeric: tabular-nums;
}

.timer.active { color: #d73a49; font-weight: 600; }

.actions { display: flex; gap: 0.35rem; }

.actions button {
  padding: 0.4rem 0.7rem;
  border: 1px solid #d1d5da;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;
  transition: all 0.15s;
}

.focus-btn:hover:not(:disabled) { background: #d73a49; color: white; border-color: #d73a49; }
.stop-btn { background: #d73a49; color: white; border-color: #d73a49; }
.reset-btn:hover { background: #f6f8fa; }
.delete-btn:hover { background: #d73a49; color: white; border-color: #d73a49; }

.actions button:disabled { opacity: 0.5; cursor: not-allowed; }
</style>
