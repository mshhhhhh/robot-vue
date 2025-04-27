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
    }
}
export default TaskAPI