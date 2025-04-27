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


],
fixed:true,
}
export default searchConfig
