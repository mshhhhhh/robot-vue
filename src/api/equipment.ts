import request from '@/utils/request'

const BASE_URL = '/api/v1/resource'

const ResourceAPI = {
  // 获取设备列表
  getPage(params) {
    return request({
      url: `${BASE_URL}/page`,
      method: 'get',
      params,
    })
  },
  // 获取详情
  getForm(resourceId: number) {
    return request({
      url: `${BASE_URL}/${resourceId}/form`,
      method: 'get',
    })
  },
  /**
   * 添加用户
   *
   * @param data 用户表单数据
   */
  add(data) {
    return request({
      url: `${BASE_URL}`,
      method: 'post',
      data: data,
    })
  },
}

export default ResourceAPI
