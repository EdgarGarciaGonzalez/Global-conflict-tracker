# 🌍 Global Conflict Monitor

Aplicació Vue 3 per monitorar conflictes armats globals.

## 🚀 Instal·lació i execució

```bash
# 1. Instal·lar dependències
npm install

# 2. Iniciar servidor de desenvolupament
npm run dev

# 3. Obrir al navegador
# → http://localhost:5173
```

## 🏗️ Build per producció

```bash
npm run build
npm run preview
```

## 📁 Estructura del projecte

```
src/
├── assets/
│   └── main.css              # Estils globals
├── components/
│   ├── ConflictCard.vue      # Card reutilitzable (Props + Emits)
│   ├── BaseCard.vue          # Contenidor flexible amb Slots
│   └── StatusBadge.vue       # Badge d'estat
├── composables/
│   └── useTranslations.js    # Composable multidioma (CA/EN)
├── data/
│   └── conflicts.js          # Dades mock + utilitats + traduccions
├── router/
│   └── index.js              # Vue Router (rutes dinàmiques)
├── stores/
│   └── conflicts.js          # Pinia Store (estat global)
├── views/
│   ├── DashboardView.vue     # Tauler amb estadístiques i gràfics
│   ├── ConflictsView.vue     # Llistat amb cerca i filtres
│   ├── ConflictDetailView.vue # Detall per ID (/conflicts/:id)
│   └── CreateConflictView.vue # Formulari de creació
├── App.vue                   # Component arrel + Nav
└── main.js                   # Entry point
```

## ✅ Requisits implementats

### Directives de Reactivitat
- **`v-model`** — Formulari complet de creació amb validació
- **`v-bind` (`:`)**  — Classes dinàmiques per estat, colors per intensitat, banderes
- **`v-for` i `v-if`** — Llistes, timeline, parts, gestió d'estats buits

### Comunicació entre Components
- **Props** — `ConflictCard` rep `conflict` com a prop
- **Emits** — `ConflictCard` emet `@delete`, `@resolve`, `@view` al pare

### Lògica i Navegació
- **Computed Properties** — `filteredConflicts` (cerca temps real), estadístiques, regions
- **Rutes Dinàmiques** — `/conflicts/:id` amb `useRoute()`

### Estructura i Reutilització
- **Pinia Store** — Gestió global de conflictes, idioma, accions
- **Slots** — `BaseCard` amb slot per a contingut flexible

## 🌟 Bonus implementats

- 🏳️ **Banderes** — Emoji per codi ISO automàtic
- 📊 **Chart.js** — Doughnut chart + barres de regions
- 🌐 **Multidioma** — Selector CA/EN, tota la interfície
- 🔍 **Cerca temps real** — Filtre mentre escrius
- 🎨 **Colors per estat** — Vermell/verd/blau + animació "live"

## 🛠️ Tecnologies

- Vue 3 (Composition API + `<script setup>`)
- Vue Router 4
- Pinia 2
- Chart.js 4
- Vite 5
