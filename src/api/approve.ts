import request from '@/utils/request'
import qs from 'qs'
const BASE_URL = '/approve'

const ApproveAPI = {
  // 获取审批列表
  getPage(params) {
    return request({
      url: `${BASE_URL}/page`,
      method: 'get',
      params,
      paramsSerializer: (params) => qs.stringify(params, { arrayFormat: 'repeat' }),
    })
  },
  // 审批通过
  approveForm(approveId: number) {
    return request({
      url: `${BASE_URL}/access/${approveId}`,
      method: 'post',
    })
  },
  // 审批拒绝
  refuseForm(approveId: number, data: string) {
    return request({
      url: `${BASE_URL}/refuse/${approveId}`,
      method: 'post',
      data,
    })
  },
  // 发起审批
  startForm(data) {
    return request({
      url: `${BASE_URL}/send`,
      method: 'post',
      data,
    })
  },
}
export default ApproveAPI
