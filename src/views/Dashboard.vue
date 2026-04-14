<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import TaskForm from '../components/TaskForm.vue'
import TaskItem from '../components/TaskItem.vue'
import TaskStats from '../components/TaskStats.vue'

const STORAGE_KEY = 'task-dashboard-tasks'

const tasks = ref([])
const filter = ref('all') // all | active | completed
const search = ref('')

// Load once on mount
onMounted(() => {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    try { tasks.value = JSON.parse(saved) } catch { tasks.value = [] }
  }
})

// Persist on any change
watch(tasks, (val) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
}, { deep: true })

// Computed filtering (status + search)
const visibleTasks = computed(() => {
  let list = tasks.value
  if (filter.value === 'active') list = list.filter(t => !t.completed)
  else if (filter.value === 'completed') list = list.filter(t => t.completed)
  const q = search.value.trim().toLowerCase()
  if (q) list = list.filter(t => t.title.toLowerCase().includes(q))
  return list
})

function addTask(task) {
  tasks.value.push({
    id: Date.now() + Math.random(),
    title: task.title,
    priority: task.priority,
    category: task.category,
    completed: false
  })
}

function deleteTask(id) {
  tasks.value = tasks.value.filter(t => t.id !== id)
}

function toggleTask(id) {
  const t = tasks.value.find(t => t.id === id)
  if (t) t.completed = !t.completed
}
</script>

<template>
  <h1>Task Dashboard</h1>

  <TaskStats :tasks="tasks" />

  <TaskForm @add="addTask" />

  <div class="controls">
    <input
      v-model="search"
      type="text"
      placeholder="Search tasks..."
      class="search"
    />
    <div class="filters">
      <button
        v-for="f in ['all', 'active', 'completed']"
        :key="f"
        :class="{ active: filter === f }"
        @click="filter = f"
      >
        {{ f.charAt(0).toUpperCase() + f.slice(1) }}
      </button>
    </div>
  </div>

  <h2>Tasks ({{ visibleTasks.length }})</h2>

  <div v-if="visibleTasks.length === 0" class="empty">
    No tasks to show. {{ tasks.length === 0 ? 'Add one above!' : 'Try a different filter.' }}
  </div>

  <TransitionGroup name="list" tag="ul" class="task-list">
    <TaskItem
      v-for="task in visibleTasks"
      :key="task.id"
      :task="task"
      @toggle="toggleTask"
      @delete="deleteTask"
    />
  </TransitionGroup>
</template>

<style scoped>
.controls {
  display: flex;
  gap: 1rem;
  margin: 1.5rem 0 0.5rem;
  flex-wrap: wrap;
}

.search {
  flex: 1;
  min-width: 200px;
  padding: 0.6rem 0.9rem;
  border: 1px solid #d1d5da;
  border-radius: 6px;
  font-size: 0.95rem;
}

.search:focus {
  outline: none;
  border-color: #0366d6;
  box-shadow: 0 0 0 3px rgba(3, 102, 214, 0.15);
}

.filters { display: flex; gap: 0.4rem; }

.filters button {
  padding: 0.5rem 0.9rem;
  border: 1px solid #d1d5da;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.15s;
}

.filters button:hover { background: #f6f8fa; }
.filters button.active {
  background: #0366d6;
  color: white;
  border-color: #0366d6;
}

.task-list { list-style: none; }

.empty {
  padding: 2rem;
  text-align: center;
  color: #6a737d;
  background: white;
  border-radius: 8px;
  border: 1px dashed #d1d5da;
}

.list-enter-active, .list-leave-active { transition: all 0.25s ease; }
.list-enter-from, .list-leave-to { opacity: 0; transform: translateX(-20px); }
</style>
