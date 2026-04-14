<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])

const title = ref('')
const priority = ref('Medium')
const category = ref('')

function submit() {
  if (!title.value.trim()) return
  emit('add', {
    title: title.value.trim(),
    priority: priority.value,
    category: category.value.trim() || 'General'
  })
  title.value = ''
  category.value = ''
  priority.value = 'Medium'
}
</script>

<template>
  <div class="form">
    <input
      v-model="title"
      type="text"
      placeholder="Task title..."
      @keyup.enter="submit"
      class="title"
    />
    <select v-model="priority">
      <option>High</option>
      <option>Medium</option>
      <option>Low</option>
    </select>
    <input
      v-model="category"
      type="text"
      placeholder="Category"
      @keyup.enter="submit"
      class="category"
    />
    <button @click="submit" :disabled="!title.trim()">Add Task</button>
  </div>
</template>

<style scoped>
.form {
  display: flex;
  gap: 0.5rem;
  background: white;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #e1e4e8;
  flex-wrap: wrap;
}

input, select {
  padding: 0.6rem 0.8rem;
  border: 1px solid #d1d5da;
  border-radius: 6px;
  font-size: 0.95rem;
}

input:focus, select:focus {
  outline: none;
  border-color: #0366d6;
  box-shadow: 0 0 0 3px rgba(3, 102, 214, 0.15);
}

.title { flex: 2; min-width: 180px; }
.category { flex: 1; min-width: 120px; }

button {
  padding: 0.6rem 1.2rem;
  background: #0366d6;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.15s;
}

button:hover:not(:disabled) { background: #0256c2; }
button:disabled { background: #a5b3c1; cursor: not-allowed; }
</style>
