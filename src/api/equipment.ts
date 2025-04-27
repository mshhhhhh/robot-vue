import request from '@/utils/request'
import qs from 'qs';
const BASE_URL = '/api/v1/resource'
const BASE_URL_RECORD = '/api/v1/userResource'
const ResourceAPI = {
  // 获取设备列表
  getPage(params) {
    return request({
      url: `${BASE_URL}/page`,
      method: 'get',
      params,
      paramsSerializer: params => qs.stringify(params, { arrayFormat: 'repeat' })
    })
  },
  // 获设备详情
  getForm(resourceId: number) {
    return request({
      url: `${BASE_URL}/${resourceId}/form`,
      method: 'get',
    })
  },
  // 编辑设备
  update(resourceId: number, data: any) {
    return request({
      url: `${BASE_URL}/${resourceId}`,
      method: 'put',
      data,
    })
  },
  // 删除设备
  delete(resourceId: string | number) {
    return request({
      url: `${BASE_URL}/${resourceId}`,
      method: 'delete',
    })
  },
  // 新增设备
  add(data: any) {
    return request({
      url: `${BASE_URL}`,
      method: 'post',
      data,
    })
  },
  // 设备下拉列表
  getSelect() {
    return request({
      url: `${BASE_URL}/list`,
      method: 'get',
    })
  },
  // 导入设备模板
  template() {
    return request({
      url: `${BASE_URL}/template`,
      method: 'get',
      responseType: 'blob',
    })
  },
  // 导入设备
  import(file: FormData) {
    return request({
      url: `${BASE_URL}/import`,
      method: 'post',
      data: file, // 直接将 FormData 作为 data 传递
      // 注意不要手动设置 'Content-Type'，浏览器会自动设置 multipart/form-data
    })
  },
  // 设备借用记录
  getRecordPage(params) {
    return request({
      url: `${BASE_URL_RECORD}/page`,
      method: 'get',
      params,
      paramsSerializer: params => qs.stringify(params, { arrayFormat: 'repeat' })
    })
  },
  // 归还设备
  returnResource(userResourceId) {
    return request({
      url: `${BASE_URL_RECORD}/${userResourceId}`,
      method: 'post',

    })
  },
  // 催还设备
  remindResource(userResourceId) {
    return request({
      url: `${BASE_URL_RECORD}/urge/${userResourceId}`,
      method: 'post',
    })
  }
}

export default ResourceAPI
