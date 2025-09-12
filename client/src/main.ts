import { createApp } from 'vue'

import App from './App.vue'
// 引入全局样式
import './styles/index.scss'

import router from './router/index'

// createApp(App).mount('#app')

const app = createApp(App)


app.use(router)

app.mount('#app')
