import request from '@/utils/request'
import qs from 'qs';

const TAPI = {
    // 获取任务列表
    getPage() {
        return request({
            url: '/task/getMyTaskNum',
            method: 'get',
        })
    },
    getPage1() {
        return request({
            url: '/api/v1/project/getStudentProject',
            method: 'get',
        })
    },
    // 用户数量
    getUserCount() {
        return request({
            url: '/api/v1/users/getUserNum',
            method: 'get',
        })
    },
    // 资源数量
    getResourcesCount() {
        return request({
            url: '/api/v1/resource/getPie',
            method: 'get',
        })
    },
    // 每日增加项目
    getProjectCount() {
        return request({
            url: '/api/v1/project/getEcharts',
            method: 'get',
        })
    }
    //
}
export default TAPI