import type { ISearchConfig } from '@/components/CURD/types'
import UserAPI from '@/api/user'
const searchConfig: ISearchConfig = {
  pageName: 'sys:user',
  formItems: [
    {
      type: 'input',
      label: '关键字',
      prop: 'title',
      attrs: {
        placeholder: '请输入通知标题',
        clearable: true,
        style: {
          width: '200px',
        },
      },
    },

    // {
    //   type: 'select',
    //   label: '状态',
    //   prop: 'isRead',
    //   attrs: {
    //     placeholder: '全部',
    //     clearable: true,
    //     style: {
    //       width: '100px',
    //     },
    //   },
    //   options: [
    //     { label: '已读', value: 1 },
    //     { label: '未读', value: 0 },
    //   ],
    // },
    {
      type: 'date-picker',
      label: '发布时间',
      prop: 'times',
      attrs: {
        type: 'daterange',
        'range-separator': '~',
        'start-placeholder': '开始时间',
        'end-placeholder': '截止时间',
        'value-format': 'YYYY-MM-DD',
        style: {
          width: '240px',
        },
      },
    },
  ],
}
export default searchConfig
