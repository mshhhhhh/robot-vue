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
        placeholder: '请输入项目名称',
        clearable: true,
        style: {
          width: '200px',
        },
      },
    },
    {
      type: 'select',
      label: '负责教师',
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

],
fixed:true,
}
export default searchConfig
