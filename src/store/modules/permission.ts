import type { RouteRecordRaw } from 'vue-router'
import { constantRoutes } from '@/router'
import { store } from '@/store'
import router from '@/router'
import { useUserStore } from '@/store'
import MenuAPI, { type RouteVO } from '@/api/menu'

const modules = import.meta.glob('../../views/**/**.vue')
const Layout = () => import('@/layout/index.vue')

export const usePermissionStore = defineStore('permission', () => {
  // 所有路由，包括静态和动态路由
  const routes = ref<RouteRecordRaw[]>([])
  // 混合模式左侧菜单
  const mixLeftMenus = ref<RouteRecordRaw[]>([])
  // 路由是否已加载
  const isRoutesLoaded = ref(false)

  /**
   * 生成动态路由
   */
  function generateRoutes() {
    return new Promise<RouteRecordRaw[]>((resolve, reject) => {
      MenuAPI.getRoutes()
        .then((data) => {

          if (useUserStore().userInfo.roles[0] === 'STUDENT' && useUserStore().userInfo.teacherId === null) {
            const studentRoutes = [
              {
                "path": "/",
                "component": "Layout",
                "name": "/",
                "meta": {
                  "title": "",
                  "icon": "fullscreen",
                  "hidden": false,
                  "alwaysShow": false,
                  "params": null
                },
                "children": [
                  {
                    "path": "dashboard",
                    "component": "student/noteam/index",
                    "name": "Dashboard",
                    "meta": {
                      "title": "加入团队",
                      "icon": "el-icon-Promotion",
                      "hidden": false,
                      "alwaysShow": false,
                      "params": null
                    }
                  }
                ]
              },
              {
                "path": "/info",
                "component": "Layout",
                "name": "/info",
                "meta": {
                  "title": "",
                  "icon": "bilibili",
                  "hidden": false,
                  "alwaysShow": false,
                  "params": null
                },
                "children": [
                  {
                    "path": "notice",
                    "component": "administrator/notice/index",
                    "name": "Notice",
                    "meta": {
                      "title": "通知公告",
                      "icon": "bilibili",
                      "hidden": false,
                      "alwaysShow": false,
                      "params": null
                    }
                  }
                ]
              }
            ]
            const dynamicRoutes = transformRoutes(studentRoutes)
            routes.value = constantRoutes.concat(dynamicRoutes)//静态路由和动态
            isRoutesLoaded.value = true
            resolve(dynamicRoutes)
          } else {
            const dynamicRoutes = transformRoutes(data)
            routes.value = constantRoutes.concat(dynamicRoutes)//静态路由和动态
            isRoutesLoaded.value = true
            resolve(dynamicRoutes)
          }

        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  /**
   * 混合模式菜单下根据顶部菜单路径设置左侧菜单
   *
   * @param topMenuPath - 顶部菜单路径
   */
  const setMixLeftMenus = (topMenuPath: string) => {
    const matchedItem = routes.value.find((item) => item.path === topMenuPath)
    if (matchedItem && matchedItem.children) {
      mixLeftMenus.value = matchedItem.children
    }
  }

  /**
   * 重置路由
   */
  const resetRouter = () => {
    // 删除动态路由，保留静态路由
    routes.value.forEach((route) => {
      if (route.name && !constantRoutes.find((r) => r.name === route.name)) {
        // 从 router 实例中移除动态路由
        router.removeRoute(route.name)
      }
    })

    routes.value = []
    mixLeftMenus.value = []
    isRoutesLoaded.value = false
  }

  return {
    routes,
    generateRoutes,
    mixLeftMenus,
    setMixLeftMenus,
    isRoutesLoaded,
    resetRouter,
  }
})

/**
 * 转换路由数据为组件
 */
const transformRoutes = (routes: RouteVO[]) => {
  const asyncRoutes: RouteRecordRaw[] = []
  routes.forEach((route) => {
    const tmpRoute = { ...route } as RouteRecordRaw
    // 顶级目录，替换为 Layout 组件
    if (tmpRoute.component?.toString() == 'Layout') {
      tmpRoute.component = Layout
    } else {
      // 其他菜单，根据组件路径动态加载组件

      const component = modules[`../../views/${tmpRoute.component}.vue`]
      console.log('组件', component)

      if (component) {
        tmpRoute.component = component
      } else {
        tmpRoute.component = modules['../../views/error-page/404.vue']
      }
    }

    if (tmpRoute.children) {
      tmpRoute.children = transformRoutes(route.children)
    }

    asyncRoutes.push(tmpRoute)
  })

  return asyncRoutes
}

/**
 * 在组件外使用 Pinia store 实例 @see https://pinia.vuejs.org/core-concepts/outside-component-usage.html
 */
export function usePermissionStoreHook() {
  return usePermissionStore(store)
}
