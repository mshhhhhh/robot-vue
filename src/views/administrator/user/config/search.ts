import type { ISearchConfig } from '@/components/CURD/types'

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
      prop: 'teacherName',
      attrs: {
        placeholder: '请选择教师姓名',
        clearable: true,
        style: {
          width: '200px',
        },
      },
      options: [],
      async initFn(colItem) {
        // 到时候替换教师列表
        colItem.options=[
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 },
        ]
        // colItem.options = roleOptions.map((item) => {
        //   return { label: item.label, value: item.value };
        // });
      },
    },

]
}
export default searchConfig
