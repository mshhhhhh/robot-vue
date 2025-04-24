import request from '@/utils/request'
import qs from 'qs';
const BASE_URL = '/api/v1/resource'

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
  // // 导入设备列表
  // import(file) {
  //   const formData = new FormData();
  //   formData.append('file', file);
  //   return request({
  //     url: `${BASE_URL}/import`,
  //     method: 'post',
  //     data: formData,
  //   })
  // },
  // // 下载导入模板
  // downloadTemplate() {
  //   return request({
  //     url: `${BASE_URL}/import/template`,
  //     method: 'get',
  //     responseType: 'blob',
  //   })
  // // 导出设备列表
  // exportPageData(params) {
  //   return request({
  //     url: `${BASE_URL}/export`,
  //     method: 'get',
  //     responseType: 'blob',
  //     params,
  //   })
  // }

}

export default ResourceAPI
