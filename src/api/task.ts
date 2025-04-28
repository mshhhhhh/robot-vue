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
    // 获取担任队长的项目列表
    getProjectList(params) {
        return request({
            url: '/api/v1/project/getMyCaptainProjectList',
            method: 'get',
            params
        })
    },
    // 获取项目节点列表
    getProjectNodeList(projectId) {
        return request({
            url: `/api/v1/project/getProjectNodeList/${projectId}`,
            method: 'get',
        })
    },
    // 获取项目成员列表
    getProjectMemberList(projectId) {
        return request({
            url: `/api/v1/project/getProjectMemberList/${projectId}`,
            method: 'get',
        })
    },
    // 队长分配任务
    captainAssignTask(params) {
        return request({
            url: `${BASE_URL}/give`,
            method: 'post',
            params
        })
    }
}
export default TaskAPI