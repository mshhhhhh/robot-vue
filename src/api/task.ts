import request from '@/utils/request'
import qs from 'qs';
const BASE_URL = '/task'

const TaskAPI = {
    // 获取任务列表
    getPage(params) {
        return request({
            url: `${BASE_URL}/page`,
            method: 'get',
            params,
        })
    },
    // 任务状态修改
    updateStatus(taskId, flag) {
        return request({
            url: `${BASE_URL}/start/${taskId}/${flag}`,
            method: 'put',
        })
    }


}
export default TaskAPI