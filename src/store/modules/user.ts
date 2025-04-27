import AuthAPI, { type LoginData } from '@/api/auth'
import UserAPI, { type UserInfo } from '@/api/user'
import { resetRouter } from '@/router'
import { store, useDictStoreHook } from '@/store'
import { setToken, setRefreshToken, getRefreshToken, clearToken } from '@/utils/auth'
import { usePermissionStoreHook } from '@/store/modules/permission'

export const useUserStore = defineStore('userInfo', () => {
  const userInfo = useStorage<UserInfo>('userInfo', {} as UserInfo)

  // 登录
  function login(loginData: LoginData) {
    return new Promise<void>((resolve, reject) => {
      AuthAPI.login(loginData)
        .then((data) => {
          const { tokenType, accessToken } = data
          setToken(tokenType + ' ' + accessToken) // Bearer eyJhbGciOiJIUzI1NiJ9.xxx.xxx
          resolve()
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  // 获取信息(用户昵称、头像、角色集合、权限集合)
  function getUserInfo() {
    return new Promise<UserInfo>((resolve, reject) => {
      UserAPI.getInfo()
        .then((data) => {
          if (!data) {
            reject('验证失败，请重新登录')
            return
          }
          if (!data.roles || data.roles.length <= 0) {
            reject('获取用户信息: 角色列表必须是非null数组!')
            return
          }
          Object.assign(userInfo.value, { ...data })
          console.log('啊啊userInfo', Object.assign(userInfo.value, { ...data }));

          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  // 用户登出
  function logout() {
    return new Promise<void>((resolve, reject) => {
      AuthAPI.logout()
        .then(() => {
          clearUserData();
          resolve()
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  /**
   * 清理用户数据
   *
   * @returns
   */
  function clearUserData() {
    return new Promise<void>((resolve) => {
      clearToken()
      usePermissionStoreHook().resetRouter()
      useDictStoreHook().clearDictionaryCache()
      resolve()
    })
  }

  return {
    userInfo,
    login,
    getUserInfo,
    logout,
    clearUserData,
  }
})

/**
 * 用于在组件外部（如在Pinia Store 中）使用 Pinia 提供的 store 实例。
 * 官方文档解释了如何在组件外部使用 Pinia Store：
 * https://pinia.vuejs.org/core-concepts/outside-component-usage.html#using-a-store-outside-of-a-component
 */
export function useUserStoreHook() {
  return useUserStore(store)
}
