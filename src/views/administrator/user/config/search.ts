import type { ISearchConfig } from '@/components/CURD/types'
import UserAPI from '@/api/user'
const searchConfig: ISearchConfig = {
  pageName: 'sys:user',
  formItems: [
    {
      type: 'input',
      label: '关键字',
      prop: 'name',
      attrs: {
        placeholder: '请输入姓名',
        clearable: true,
        style: {
          width: '200px',
        },
      },
    },

    {
      type: 'select',
      label: '状态',
      prop: 'status',
      attrs: {
        placeholder: '全部',
        clearable: true,
        style: {
          width: '100px',
        },
      },
      options: [
        { label: '启用', value: 1 },
        { label: '禁用', value: 0 },
      ],
    },
    {
      type: 'date-picker',
      label: '创建时间',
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
    {
      type: 'select',
      label: '教师旗下成员',
      prop: 'teacherId',
      attrs: {
        placeholder: '请选择教师姓名',
        clearable: true,
        style: {
          width: '200px',
        },
      },
      options: [],
      async initFn(colItem) {
        colItem.options = await UserAPI.getTeachersOptions()
      },
    },

]
}
export default searchConfig
