import type { ISearchConfig } from '@/components/CURD/types'
import ProjectAPI from '@/api/project'
const searchConfig: ISearchConfig = {
  pageName: 'sys:user',
  formItems: [
    {
      type: 'input',
      label: '关键字',
      prop: 'name',
      attrs: {
        placeholder: '请输入任务名称',
        clearable: true,
        style: {
          width: '200px',
        },
      },
    },
    {
      type: 'select',
      label: '项目名称列表',
      prop: 'projectId',
      attrs: {
        placeholder: '请选择项目名',
        clearable: true,
        style: {
          width: '200px',
        },
      },
      options: [],
      async initFn(colItem) {
        colItem.options = await ProjectAPI.getProjectOptions()
      },
    },

  ]
}
export default searchConfig
