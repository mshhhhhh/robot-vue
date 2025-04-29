import type { ISearchConfig } from '@/components/CURD/types'
const searchConfig: ISearchConfig = {
  pageName: 'sys:user',
  formItems: [
    {
      type: 'input',
      label: '关键字',
      prop: 'name',
      attrs: {
        placeholder: '请输入项目名称',
        clearable: true,
        style: {
          width: '200px',
        },
      },
    },
    {
      type: 'select',
      label: '项目状态',
      prop: 'status',
      attrs: {
        placeholder: '全部',
        clearable: true,
        style: {
          width: '100px',
        },
      },
      options: [
        { label: '已立项', value: 0 },
        { label: '进行中', value: 1 },
        { label: '已归档', value: 2 },
      ],
    },

  ],
  fixed: true,
}
export default searchConfig
