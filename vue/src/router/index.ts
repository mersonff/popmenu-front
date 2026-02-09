import { createRouter, createWebHistory } from "vue-router"

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "restaurants",
      component: () => import("@/views/RestaurantsView.vue"),
    },
    {
      path: "/restaurants/:id",
      name: "restaurant",
      component: () => import("@/views/RestaurantDetailView.vue"),
    },
    {
      path: "/import",
      name: "import",
      component: () => import("@/views/ImportView.vue"),
    },
  ],
})

export default router
