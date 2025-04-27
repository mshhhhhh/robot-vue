import type { ISearchConfig } from '@/components/CURD/types'

const searchConfig: ISearchConfig = {
  pageName: 'sys:user',
  formItems: [
    {
      type: 'input',
      label: '关键字',
      prop: 'title',
      attrs: {
        placeholder: '请输入借用设备/借用人',
        clearable: true,
        style: {
          width: '200px',
        },
      },
    },
    {
      type: 'date-picker',
      label: '申请时间',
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
  fixed: true,
}

export default searchConfig
