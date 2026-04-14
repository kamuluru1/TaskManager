# Task Dashboard

A functional task management dashboard built with Vue 3 (Composition API, `<script setup>`) and Vue Router.

## Features

- **Task creation** with title, priority (High/Medium/Low), and category
- **Reactive list** that updates instantly on add/delete
- **Toggle complete** with strikethrough styling
- **Computed filtering** by status (All / Active / Completed)
- **Search bar** using a `computed` property
- **Persistent storage** via a `watch` on the task list → `localStorage`
- **Vue Router** with `/` (dashboard) and `/about` (methodology) routes
- **Props & emits** for parent-child communication
- **Bonus:** Per-task 25-minute Pomodoro Focus Mode using `ref` + `setInterval`

## Project Structure

```
src/
├── components/
│   ├── TaskForm.vue      # Input form (emits 'add')
│   ├── TaskItem.vue      # Individual task + Focus Mode timer
│   └── TaskStats.vue     # Summary of total/active/completed
├── views/
│   ├── Dashboard.vue     # Main task list (state owner)
│   └── About.vue         # Productivity Methodology page
├── router/
│   └── index.js          # Vue Router config
├── App.vue
├── main.js
└── style.css
```

## Setup

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```
