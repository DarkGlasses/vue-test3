import { createApp } from 'vue'
import App from './App.vue'
// import './index.css'
import router from './router'
import { createPinia } from 'pinia'
import './App.css'

// createApp(App).mount('#app')

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
