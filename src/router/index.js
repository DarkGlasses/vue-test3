import { createRouter, createWebHistory} from "vue-router";
import HomeView from "../views/HomeView.vue";
import LoginView from "../views/LOginView.vue";
import Register from "../views/Register.vue";
import LoginShow from "../views/LoginShow.vue";
import RegisterShow from "../views/RegisterShow.vue";

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginView.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/Register.vue')
  },
  {
    path: '/loginshow',
    name: 'LoginShow',
    component: () => import('../views/LoginShow.vue')
  },
  {
    path: '/registershow',
    name: 'RegisterShow',
    component: () => import('../views/RegisterShow.vue')
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;