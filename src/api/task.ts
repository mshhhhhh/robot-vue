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
    },
    // 队长分配任务列表
    getCaptainPage(params) {
        return request({
            url: `${BASE_URL}/page/captain`,
            method: 'get',
            params,
        })
    },
    // 队长删除任务
    deleteByIds(taskId) {
        return request({
            url: `${BASE_URL}/delete/${taskId}`,
            method: 'post',
        })
    },
}
export default TaskAPI