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
    }
}
export default TAPI