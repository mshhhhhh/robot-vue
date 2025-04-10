import request from '@/utils/request'

const AUTH_BASE_URL = '/api/v1/auth'

const AuthAPI = {
  /** 登录接口*/
  login(data: LoginData) {
    const formData = new FormData()
    formData.append('username', data.username)
    formData.append('password', data.password)
    formData.append('captchaKey', data.captchaKey)
    formData.append('captchaCode', data.captchaCode)
    return request<any, LoginResult>({
      url: `${AUTH_BASE_URL}/login`,
      method: 'post',
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },

  /** 刷新 token 接口*/
  refreshToken(refreshToken: string) {
    return request<any, LoginResult>({
      url: `${AUTH_BASE_URL}/refresh-token`,
      method: 'post',
      data: { refreshToken: refreshToken },
      headers: {
        Authorization: 'no-auth',
      },
    })
  },

  /** 注销接口*/
  logout() {
    return request({
      url: `${AUTH_BASE_URL}/logout`,
      method: 'delete',
    })
  },

  /** 获取验证码接口*/
  getCaptcha() {
    return request<any, CaptchaResult>({
      url: `${AUTH_BASE_URL}/captcha`,
      method: 'get',
    })
  },
  /** 注册接口*/
  register(data: UserForm) {
    return request<any, LoginResult>({
      url: '/api/v1/users',
      method: 'post',
      data,
    })
  }

}

export default AuthAPI

/** 登录请求参数 */
export interface LoginData {
  /** 用户名 */
  username: string
  /** 密码 */
  password: string
  /** 验证码缓存key */
  captchaKey: string
  /** 验证码 */
  captchaCode: string
}
/** 注册请求参数 */
export interface UserForm {
  /** 学号/工号 */
  username: string
  /** 姓名 */
  name: string
    /** 性别 */
    gender: number
  /** 密码 */
  password: string
  /** 邮箱 */
  email: string
  /** 手机号 */
  phone: string
/** 学院 */
  institute: string
  /** 专业 */
  major: string
  /** 班级 */
  grade: string
  /** 个人简介 */
  introduction: string


}

/** 登录响应 */
export interface LoginResult {
  /** 访问令牌 */
  accessToken: string
  /** 刷新令牌 */
  refreshToken: string
  /** 令牌类型 */
  tokenType: string
  /** 过期时间(秒) */
  expiresIn: number
}

/** 验证码响应 */
export interface CaptchaResult {
  /** 验证码缓存key */
  captchaKey: string
  /** 验证码图片Base64字符串 */
  captchaBase64: string
}
