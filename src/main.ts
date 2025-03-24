import { createApp } from 'vue'
import App from './App.vue'
import setupPlugins from '@/plugins'

// 本地 SVG 加载方式由 vite-plugin-svg-icons 切换为 @unocss/preset-icons
import 'uno.css'
// 本地SVG图标
import 'virtual:svg-icons-register'
// 暗黑主题样式
import 'element-plus/theme-chalk/dark/css-vars.css'
// 暗黑模式自定义变量
import '@/styles/dark/css-vars.css'
import '@/styles/index.scss'
import 'uno.css'
import 'animate.css'

const app = createApp(App)
// 注册插件
app.use(setupPlugins)
app.mount('#app')
