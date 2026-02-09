# Popmenu Frontend

Two frontend implementations for the [Popmenu API](https://github.com/mersonff/popmenu) — one in Vue 3 and one in React 19.

## Structure

```
vue/     — Vue 3 + shadcn-vue (port 5173)
react/   — React 19 + shadcn/ui (port 5174)
```

Both apps proxy `/api/*` requests to the Rails API at `localhost:3000`.

## Getting Started

### Vue

```bash
cd vue
npm install
npm run dev    # http://localhost:5173
```

### React

```bash
cd react
npm install
npm run dev    # http://localhost:5174
```

Make sure the [Popmenu API](https://github.com/mersonff/popmenu) is running on port 3000.
