import request from '@/utils/request'
import qs from 'qs';
const BASE_URL = '/api/v1/approve'

const ApproveAPI = {
    // 获取审批列表
    getPage(params) {
        return request({
            url: `${BASE_URL}/page`,
            method: 'get',
            params,
            paramsSerializer: params => qs.stringify(params, { arrayFormat: 'repeat' })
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

export default ApproveAPI