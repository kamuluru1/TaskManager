<script setup></script>

<template>
  <h1>Productivity Methodology</h1>
  <div class="prose">
    <p>
      This dashboard is built around a lightweight blend of the
      <strong>Pomodoro Technique</strong> and
      <strong>Eisenhower-style prioritization</strong>. The goal is to make
      it trivial to capture work, decide what matters, and then actually do it.
    </p>

    <h2>1. Capture</h2>
    <p>
      Every task gets a title, a priority (High / Medium / Low), and a
      category. Capturing is deliberately fast — friction at intake is the
      fastest way to kill a system.
    </p>

    <h2>2. Prioritize</h2>
    <p>
      Priority maps loosely to urgency-importance. "High" items are the ones
      you'd feel bad about skipping today; "Low" items are the nice-to-haves
      that shouldn't crowd out the top of the list.
    </p>

    <h2>3. Focus</h2>
    <p>
      The <strong>Focus Mode</strong> button on each task starts a 25-minute
      Pomodoro countdown tied to that specific item. One task, one timer,
      no multitasking. When the timer ends, take a short break before
      starting another.
    </p>

    <h2>4. Persist</h2>
    <p>
      Your list is saved to <code>localStorage</code> automatically on every
      change, so a refresh never costs you state.
    </p>
  </div>
</template>

<style scoped>
.prose {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  line-height: 1.7;
  border: 1px solid #e1e4e8;
}
.prose p { margin-bottom: 1rem; }
.prose code {
  background: #f6f8fa;
  padding: 0.15rem 0.4rem;
  border-radius: 4px;
  font-size: 0.9em;
}
</style>
