import request from '@/utils/request'
import qs from 'qs';
const BASE_URL = '/api/v1/project'

const ProjectAPI = {
    // 获取项目列表
    getPage(params) {
        return request({
            url: `${BASE_URL}/list`,
            method: 'get',
            params,
        })
    },
    // 项目成员列表
    getPerson(projectId) {
        return request({
            url: `${BASE_URL}/${projectId}/userList`,
            method: 'get',
        })
    },
    // 项目详情表单
    getDetail(projectId) {
        return request({
            url: `${BASE_URL}/${projectId}/form`,
            method: 'get',
        })
    },
    // 编辑项目
    editProject(id, data) {
        return request({
            url: `${BASE_URL}/${id}`,
            method: 'put',
            data
        })
    },
    // 新增项目
    addProject(data) {
        return request({
            url: `${BASE_URL}`,
            method: 'post',
            data
        })
    },
    // 删除项目
    deleteProject(id) {
        return request({
            url: `${BASE_URL}/${id}`,
            method: 'delete',
        })
    },
    // 启动项目
    startProject(id, data) {
        console.log('启动项目', data);

        return request({
            url: `${BASE_URL}/start/${id}`,
            method: 'post',
            data
        })
    },
    // 归档项目
    archiveProject(projectId) {
        return request({
            url: `${BASE_URL}/archive/${projectId}`,
            method: 'post',
        })
    },
    // 获取项目统计
    getProjectStatistics() {
        return request({
            url: `${BASE_URL}/getTotal`,
            method: 'get',
        })
    },
    // 学生项目
    getMyProject(params) {
        return request({
            url: `${BASE_URL}/getMyProject`,
            method: 'get',
            params
        })
    },
    // 设置队长
    setLeader(projectId, userId) {
        return request({
            url: `${BASE_URL}/setCaptain/${projectId}/${userId}`,
            method: 'post',
        })
    },
    // 获取成员任务
    getPersonTask(projectId, studentId) {
        return request({
            url: `${BASE_URL}/getTaskDetail/${projectId}/${studentId}`,
            method: 'get',
        })
    },
    // 项目下拉列表
    getProjectOptions() {
        return request({
            url: `${BASE_URL}/project`,
            method: 'get',
        })
    },

}

export default ProjectAPI
