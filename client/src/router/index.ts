import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../components/pageHome/index.vue'
import AboutView from '../components/pageAbout/index.vue'
import ContentView from '../components/pageContent/index.vue'

import ContackView from '../components/pageContack/index.vue'
import CaseView from '../components/pageCase/index.vue'





const routes = [
    { path: '/', component: HomeView },
    { path: '/about', component: AboutView, meta: { title: '思哲科技 | 关于我们' } },
    { path: '/content', component: ContentView, meta: { title: '思哲科技 | 服务内容' } },
    { path: '/contack', component: ContackView, meta: { title: '思哲科技 | ' } },
    { path: '/case', component: CaseView, meta: { title: '思哲科技 | ' } },


]


const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
})

// 全局路由守卫设置标题
router.afterEach((to) => {
    document.title = to.meta.title as string || '思哲科技-专业软件开发和企业数字化转型'
})

export default router
