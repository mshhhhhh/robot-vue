import request from '@/utils/request'
import qs from 'qs';
const BASE_URL = '/api/v1/users/'

const ForgotAPI = {
    sendEmail(data) {
        return request({
            url: `${BASE_URL}/sendEmail`,
            method: 'post',
            data
        })
    },
    sumbitForm(data) {
        return request({
            url: `${BASE_URL}/forgot`,
            method: 'post',
            data
        })
    }
}
export default ForgotAPI