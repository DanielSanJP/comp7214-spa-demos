<script setup lang="ts">
// Vue 3 Composition API with <script setup>.
import { ref, computed, onMounted } from 'vue'

interface User {
  id: number
  name: string
  username: string
  email: string
  company: { name: string }
  address: { city: string }
}

// Reactive state: Vue tracks these refs and re-renders when they change.
const users = ref<User[]>([])
const query = ref('')
const loading = ref(true)
const error = ref<string | null>(null)

// Data is fetched in the browser after the component mounts (classic SPA flow).
onMounted(async () => {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!res.ok) throw new Error(`API responded with ${res.status}`)
    users.value = await res.json()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to load'
  } finally {
    loading.value = false
  }
})

// A computed value automatically recalculates when query or users change.
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return users.value
  return users.value.filter(
    (u) =>
      u.name.toLowerCase().includes(q) ||
      u.company.name.toLowerCase().includes(q) ||
      u.address.city.toLowerCase().includes(q),
  )
})
</script>

<template>
  <main class="page">
    <header class="hero">
      <span class="badge">COMP.7214 · Vue 3 demo</span>
      <h1>SPA Directory</h1>
      <p>
        This list is fetched <strong>in the browser</strong> after the component
        mounts, then filtered reactively with Vue's Composition API — a classic
        single-page-application data flow.
      </p>
    </header>

    <p v-if="loading" class="muted">Loading users…</p>
    <p v-else-if="error" class="error">Error: {{ error }}</p>

    <section v-else>
      <input
        v-model="query"
        class="search"
        type="search"
        placeholder="Filter by name, company or city…"
        aria-label="Filter users"
      />
      <p class="count">{{ filtered.length }} of {{ users.length }} users</p>
      <ul class="grid">
        <li v-for="u in filtered" :key="u.id" class="card">
          <h2>{{ u.name }}</h2>
          <p class="muted">@{{ u.username }}</p>
          <p>{{ u.email }}</p>
          <p class="company">{{ u.company.name }}</p>
          <p class="muted">{{ u.address.city }}</p>
        </li>
        <li v-if="filtered.length === 0" class="empty">No matches.</li>
      </ul>
    </section>

    <footer class="foot">Data source: jsonplaceholder.typicode.com · Vue 3 + Vite</footer>
  </main>
</template>

<!-- Global styles (not scoped): CSS variables + body reset -->
<style>
:root {
  --bg: #f7f7fb;
  --fg: #171720;
  --muted: #6b7280;
  --card: #ffffff;
  --border: #e5e7eb;
  --accent: #4f46e5;
  --badge-bg: #eef2ff;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0b0b12;
    --fg: #ededf2;
    --muted: #9aa0ac;
    --card: #16161f;
    --border: #26262f;
    --accent: #8b83ff;
    --badge-bg: #1e1b3a;
  }
}
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
body {
  background: var(--bg);
  color: var(--fg);
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  line-height: 1.5;
}
#app {
  min-height: 100vh;
}
</style>

<!-- Component styles (scoped to this component only) -->
<style scoped>
.page {
  max-width: 960px;
  margin: 0 auto;
  padding: 3rem 1.25rem;
}
.hero {
  margin-bottom: 2rem;
}
.badge {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent);
  background: var(--badge-bg);
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  margin-bottom: 1rem;
}
.hero h1 {
  font-size: 2.25rem;
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
}
.hero p {
  color: var(--muted);
  max-width: 60ch;
}
.search {
  width: 100%;
  padding: 0.8rem 1rem;
  font-size: 1rem;
  border: 1px solid var(--border);
  border-radius: 0.6rem;
  background: var(--card);
  color: var(--fg);
  margin-bottom: 0.75rem;
}
.search:focus {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}
.count {
  color: var(--muted);
  font-size: 0.85rem;
  margin-bottom: 1rem;
}
.grid {
  list-style: none;
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}
.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 0.8rem;
  padding: 1.1rem;
}
.card h2 {
  font-size: 1.05rem;
  margin-bottom: 0.15rem;
}
.card p {
  font-size: 0.88rem;
}
.muted {
  color: var(--muted);
}
.error {
  color: #dc2626;
}
.company {
  color: var(--accent);
  font-weight: 600;
  margin-top: 0.4rem;
}
.empty {
  color: var(--muted);
}
.foot {
  margin-top: 2.5rem;
  color: var(--muted);
  font-size: 0.8rem;
}
</style>
