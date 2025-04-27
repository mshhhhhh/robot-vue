<template>
  <div class="login">
    <!-- 登录页头部 -->
    <div class="login-header">
      <div class="flex-y-center">
        <el-switch
          v-model="isDark"
          inline-prompt
          active-icon="Moon"
          inactive-icon="Sunny"
          @change="toggleTheme"
        />
      </div>
    </div>
    <div>
      <div class="container">
        <div class="content">
          <div class="drop">
            <div class="contentBox">
              <div class="form-title">
                <h2>{{ defaultSettings.title }}</h2>
                <el-dropdown style="position: absolute; right: 0">
                  <div class="cursor-pointer">
                    <el-icon>
                      <arrow-down />
                    </el-icon>
                  </div>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item>
                        <el-tag>{{ defaultSettings.version }}</el-tag>
                      </el-dropdown-item>
                      <el-dropdown-item @click="setLoginCredentials('root', '123456')">
                        管理员：root/123456
                      </el-dropdown-item>
                      <el-dropdown-item @click="setLoginCredentials('teacher', '123456')">
                        教师：teacher/123456
                      </el-dropdown-item>
                      <el-dropdown-item @click="setLoginCredentials('captain', '123456')">
                        队长：captain/123456
                      </el-dropdown-item>
                      <el-dropdown-item @click="setLoginCredentials('student', '123456')">
                        学生：student/123456
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </div>
              <el-form ref="loginFormRef" :model="loginData" :rules="loginRules">
                <div class="inputBox">
                  <el-form-item prop="username">
                    <el-input
                      ref="username"
                      v-model="loginData.username"
                      placeholder="请输入用户名"
                      name="username"
                      size="large"
                      class="h-[48px]"
                      :prefix-icon="Search"
                    />
                  </el-form-item>
                </div>
                <div class="inputBox">
                  <el-tooltip :visible="isCapslock" content="大写锁定已打开" placement="right">
                    <el-form-item prop="password">
                      <el-input
                        v-model="loginData.password"
                        placeholder="请输入密码"
                        type="password"
                        name="password"
                        size="large"
                        class="h-[48px] pr-2"
                        show-password
                        @keyup="checkCapslock"
                        :prefix-icon="Search"
                      />
                    </el-form-item>
                  </el-tooltip>
                </div>
                <!-- <div class="inputBox">
                  <el-form-item prop="captchaCode">
                    <el-input
                      v-model="loginData.captchaCode"
                      auto-complete="off"
                      size="large"
                      class="flex-1"
                      placeholder="请输入验证码"
                      @keyup.enter="handleLoginSubmit"
                      :prefix-icon="Search"
                    />

                    <el-image :src="captchaBase64" class="captcha-img" @click="getCaptcha" />
                  </el-form-item>
                </div> -->
                <div class="inputBox">
                  <!-- 登录按钮 -->
                  <div
                    style="
                      width: 100%;
                      height: 100%;
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      color: #fff;
                      font-size: 18px;
                      font-weight: bold;
                    "
                    @click.prevent="handleLoginSubmit"
                  >
                    登&nbsp;录
                  </div>
                </div>
              </el-form>
            </div>
          </div>
          <div class="btns">
            <!-- <span>忘记</span>
            <span>密码</span> -->
          </div>
          <div class="btns signup" @click="handleRegisterClick">注册</div>
        </div>
      </div>
    </div>
    <page-modal
      ref="editModalRef"
      :modal-config="editModalConfig"
      @submit-click="handleSubmitClick"
    >
      <template #gender="scope">
        <Dict v-model="scope.formData[scope.prop]" code="gender" v-bind="scope.attrs" />
      </template>
    </page-modal>
    <!-- 登录页内容 -->
    <!-- <div class="login-form"> -->
    <!-- <el-form ref="loginFormRef" :model="loginData" :rules="loginRules"> -->
    <!-- <div class="form-title">
          <h2>{{ defaultSettings.title }}</h2>
          <el-dropdown style="position: absolute; right: 0">
            <div class="cursor-pointer">
              <el-icon>
                <arrow-down />
              </el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item>
                  <el-tag>{{ defaultSettings.version }}</el-tag>
                </el-dropdown-item>
                <el-dropdown-item @click="setLoginCredentials('root', '123456')">
                  管理员：root/123456
                </el-dropdown-item>
                <el-dropdown-item @click="setLoginCredentials('teacher', '123456')">
                  教师：teacher/123456
                </el-dropdown-item>
                <el-dropdown-item @click="setLoginCredentials('captain', '123456')">
                  队长：captain/123456
                </el-dropdown-item>
                <el-dropdown-item @click="setLoginCredentials('student', '123456')">
                  学生：student/123456
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div> -->

    <!-- 用户名 -->
    <!-- <el-form-item prop="username">
          <div class="input-wrapper">
            <el-icon class="mx-2">
              <User />
            </el-icon>
            <el-input
              ref="username"
              v-model="loginData.username"
              placeholder="请输入用户名"
              name="username"
              size="large"
              class="h-[48px]"
            />
          </div>
        </el-form-item> -->

    <!-- 密码 -->
    <!-- <el-tooltip :visible="isCapslock" content="大写锁定已打开" placement="right">
          <el-form-item prop="password">
            <div class="input-wrapper">
              <el-icon class="mx-2">
                <Lock />
              </el-icon>
              <el-input
                v-model="loginData.password"
                placeholder="请输入密码"
                type="password"
                name="password"
                size="large"
                class="h-[48px] pr-2"
                show-password
                @keyup="checkCapslock"
              />
            </div>
          </el-form-item>
        </el-tooltip> -->

    <!-- 验证码 -->
    <!-- <el-form-item prop="captchaCode">
          <div class="input-wrapper">
            <svg-icon icon-class="captcha" class="mx-2" />
            <el-input
              v-model="loginData.captchaCode"
              auto-complete="off"
              size="large"
              class="flex-1"
              placeholder="请输入验证码"
              @keyup.enter="handleLoginSubmit"
            />

            <el-image :src="captchaBase64" class="captcha-img" @click="getCaptcha" />
          </div>
        </el-form-item> -->

    <!-- <div class="flex-x-between w-full py-1">
          <el-checkbox> 记住我 </el-checkbox>

          <el-link type="primary" href="/forget-password"> 忘记密码 </el-link>
        </div> -->

    <!-- 登录按钮 -->
    <!-- <el-button
          :loading="loading"
          type="primary"
          size="large"
          class="w-full"
          @click.prevent="handleLoginSubmit"
        >
          登录
        </el-button> -->
    <!-- </el-form> -->
    <!-- </div> -->
  </div>
</template>

<script setup lang="ts">
import { type LocationQuery, useRoute } from 'vue-router'
import router from '@/router'
import type { FormInstance } from 'element-plus'
import defaultSettings from '@/settings'
import { ThemeEnum } from '@/enums/ThemeEnum'
import { useSettingsStore, useUserStore, useDictStore } from '@/store'
import AuthAPI, { type LoginData } from '@/api/auth'
import { Search } from '@element-plus/icons-vue'
import usePage from '@/components/CURD/usePage'
import editModalConfig from './config/edit'
const { editModalRef, handleSubmitClick } = usePage()
const userStore = useUserStore()
const settingsStore = useSettingsStore()
const dictStore = useDictStore()
const route = useRoute()

const loginFormRef = ref<FormInstance>()
const isDark = ref(settingsStore.theme === ThemeEnum.DARK) // 是否暗黑模式
const loading = ref(false) // 按钮 loading 状态
const isCapslock = ref(false) // 是否大写锁定
const captchaBase64 = ref() // 验证码图片Base64字符串

const loginData = ref<LoginData>({
  username: 'admin',
  password: '123456',
  captchaKey: '',
  captchaCode: '',
})
//登录表单验证规则
const loginRules = computed(() => {
  return {
    username: [
      {
        required: true,
        trigger: 'blur',
        message: '请输入用户名',
      },
    ],
    password: [
      {
        required: true,
        trigger: 'blur',
        message: '请输入密码',
      },
      {
        min: 6,
        message: '密码长度不能小于6位',
        trigger: 'blur',
      },
    ],
    captchaCode: [
      {
        // required: true,
        trigger: 'blur',
        message: '请输入验证码',
      },
    ],
  }
})

// 获取验证码
function getCaptcha() {
  AuthAPI.getCaptcha().then((data) => {
    loginData.value.captchaKey = data.captchaKey
    captchaBase64.value = data.captchaBase64
  })
}

// 登录
async function handleLoginSubmit() {
  loginFormRef.value?.validate((valid: boolean) => {
    if (valid) {
      loading.value = true
      userStore
        .login(loginData.value)
        .then(async () => {
          await userStore.getUserInfo()
          // 需要在路由跳转前加载字典数据，否则会出现字典数据未加载完成导致页面渲染异常
          // await dictStore.loadDictionaries()
          // 跳转到登录前的页面
          // const { path, queryParams } = parseRedirect()

          // await router.push({ path: path, query: queryParams })
          await router.push('/dashboard') // 强制跳转到 dashboard
        })
        .catch((error) => {
          ElMessage.error(error)
          userStore.clearUserData()
          getCaptcha()
        })
        .finally(() => {
          loading.value = false
        })
    }
  })
}
// 注册
function handleRegisterClick() {
  // 打开注册弹窗
  editModalRef.value?.setModalVisible()
}
/**
 * 解析 redirect 字符串 为 path 和  queryParams
 *
 * @returns { path: string, queryParams: Record<string, string> } 解析后的 path 和 queryParams
 */
function parseRedirect(): {
  path: string
  queryParams: Record<string, string>
} {
  const query: LocationQuery = route.query
  const redirect = (query.redirect as string) ?? '/'

  const url = new URL(redirect, window.location.origin)
  const path = url.pathname
  const queryParams: Record<string, string> = {}

  url.searchParams.forEach((value, key) => {
    queryParams[key] = value
  })
  console.log('等', path, queryParams)

  return { path, queryParams }
}

// 主题切换
const toggleTheme = () => {
  const newTheme = settingsStore.theme === ThemeEnum.DARK ? ThemeEnum.LIGHT : ThemeEnum.DARK
  settingsStore.changeTheme(newTheme)
}

// 检查输入大小写
function checkCapslock(event: KeyboardEvent) {
  // 防止浏览器密码自动填充时报错
  if (event instanceof KeyboardEvent) {
    isCapslock.value = event.getModifierState('CapsLock')
  }
}

// 设置登录凭证
const setLoginCredentials = (username: string, password: string) => {
  loginData.value.username = username
  loginData.value.password = password
}

onMounted(() => {
  getCaptcha()
})
</script>

<style lang="scss" scoped>
.container {
  width: 100%;
  height: 450px;
  display: flex;
  justify-content: center;
  align-items: center;

  .content {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;

    .drop {
      width: 500px;
      height: 500px;
      box-shadow:
        inset 20px 20px 20px rgba(0, 0, 0, 0.05),
        25px 35px 20px rgba(0, 0, 0, 0.05),
        25px 30px 30px rgba(0, 0, 0, 0.05),
        inset -20px -20px 25px rgba(255, 255, 255, 0.9);
      transition: 0.5s;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 52% 48% 33% 67% / 38% 45% 55% 62%;
      position: relative;

      .contentBox {
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        text-align: center;
        padding: 40px;
        gap: 15px;

        h2 {
          color: #333;
          gap: 20px;
        }

        form {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;

          .inputBox {
            width: 305px;
            height: 50px;
            padding: 0px 10px;
            box-shadow:
              inset 2px 5px 10px rgba(0, 0, 0, 0.1),
              inset -2px -5px 10px rgba(255, 255, 255, 1),
              15px 15px 10px rgba(0, 0, 0, 0.05),
              15px 10px 15px rgba(0, 0, 0, 0.025);
            border-radius: 25px;
            position: relative;

            input {
              border: none;
              outline: none;
              background-color: transparent;
              width: 100%;
              font-size: 1em;
              padding: 10px 15px;
            }

            &::before {
              content: '';
              position: absolute;
              top: 8px;
              left: 50%;
              transform: translateX(-50%);
              width: 65%;
              height: 5px;
              background-color: rgba(255, 255, 255, 0.5);
              border-radius: 5px;
            }

            &:last-child {
              transition: 0.6s;
              width: 120px;
              background-color: #ff0f5b;
              box-shadow:
                inset 2px 5px 10px rgba(0, 0, 0, 0.1),
                15px 15px 10px rgba(0, 0, 0, 0.05),
                15px 10px 15px rgba(0, 0, 0, 0.025);

              input {
                color: #fff;
                text-transform: uppercase;
                font-size: 1em;
                cursor: pointer;
                letter-spacing: 0.1em;
                font-weight: 500;
              }

              &:hover {
                width: 150px;
              }
            }
          }
        }
      }

      &:hover {
        border-radius: 50%;
      }

      &::before {
        content: '';
        position: absolute;
        top: 50px;
        left: 85px;
        width: 35px;
        height: 35px;
        border-radius: 50%;
        background-color: #fff;
        opacity: 0.9;
      }

      &::after {
        content: '';
        position: absolute;
        top: 90px;
        left: 110px;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background-color: #fff;
        opacity: 0.9;
      }
    }

    .btns {
      position: absolute;
      right: -120px;
      bottom: 0;
      width: 120px;
      height: 120px;
      background-color: #c61dff;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap;
      cursor: pointer;
      text-decoration: none;
      color: #fff;
      line-height: 1.2em;
      letter-spacing: 0.1em;
      font-size: 1em;
      transition: 0.25s;
      text-align: center;
      box-shadow:
        inset 10px 10px 10px rgba(190, 1, 254, 0.05),
        25px 35px 20px rgba(190, 1, 254, 0.1),
        25px 30px 30px rgba(190, 1, 254, 0.1),
        inset -10px -10px 15px rgba(255, 255, 255, 0.5);
      border-radius: 44% 56% 65% 35% / 57% 58% 42% 43%;
      user-select: none;

      &:hover {
        border-radius: 50%;
      }

      &::before {
        content: '';
        position: absolute;
        top: 15px;
        left: 30px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background-color: #fff;
        opacity: 0.45;
      }
    }

    .signup {
      bottom: 150px;
      right: -120px;
      width: 80px;
      height: 80px;
      border-radius: 49% 51% 52% 48%/ 63% 59% 41% 37%;
      background-color: #01b4ff;
      box-shadow:
        inset 10px 10px 10px rgba(1, 180, 255, 0.05),
        25px 35px 20px rgba(1, 180, 255, 0.1),
        25px 30px 30px rgba(1, 180, 255, 0.1),
        inset -10px -10px 15px rgba(255, 255, 255, 0.5);

      &::before {
        left: 20px;
        width: 15xpx;
        height: 15px;
      }
    }
  }
}

.login {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 20px;
  overflow-y: auto;
  background: url('@/assets/images/login-bg.jpg') no-repeat center right;

  .login-header {
    position: absolute;
    top: 0;
    display: flex;
    justify-content: right;
    width: 100%;
    padding: 15px;

    .logo {
      width: 26px;
      height: 26px;
    }

    .title {
      margin: auto 5px;
      font-size: 24px;
      font-weight: bold;
      color: #3b82f6;
    }
  }

  .login-form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 460px;
    padding: 40px;
    overflow: hidden;
    background-color: #fff;
    border-radius: 5px;
    box-shadow: var(--el-box-shadow-light);

    @media (width <= 460px) {
      width: 100%;
      padding: 20px;
    }

    .form-title {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 0 20px;
      text-align: center;
    }

    .input-wrapper {
      display: flex;
      align-items: center;
      width: 100%;
    }

    .captcha-img {
      height: 48px;
      cursor: pointer;
      border-top-right-radius: 6px;
      border-bottom-right-radius: 6px;
    }

    .third-party-login {
      display: flex;
      justify-content: center;
      width: 100%;
      color: var(--el-text-color-secondary);

      *:not(:first-child) {
        margin-left: 20px;
      }

      .icon {
        cursor: pointer;
      }
    }
  }

  .login-footer {
    position: fixed;
    bottom: 0;
    width: 100%;
    padding: 10px 0;
    text-align: center;
  }
}

:deep(.el-form-item) {
  background: var(--el-input-bg-color);

  border-radius: 5px;
}

:deep(.el-input) {
  .el-input__wrapper {
    background-color: transparent;
    box-shadow: none;

    &.is-focus,
    &:hover {
      box-shadow: none !important;
    }

    input:-webkit-autofill {
      /* 通过延时渲染背景色变相去除背景颜色 */
      transition: background-color 1000s ease-in-out 0s;
    }
  }
}

html.dark {
  .login {
    background: url('@/assets/images/login-bg-dark.jpg') no-repeat center right;

    .login-form {
      background: transparent;
      box-shadow: var(--el-box-shadow);
    }
  }
}
</style>
