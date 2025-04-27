import ResourceAPI from "@/api/equipment";
import type { IModalConfig } from "@/components/CURD/types";

const modalConfig: IModalConfig = {
  pageName: "sys:user",
  dialog: {
    title: "新增设备",
    width: 800,
    draggable: true,
  },
  form: {
    labelWidth: 100,
  },
  formAction: ResourceAPI.add,
  beforeSubmit(data) {
    console.log("提交之前处理", data);
  },
  formItems: [
    {
      label: "设备名称",
      prop: "name",
      rules: [{ required: true, message: "设备名不能为空", trigger: "blur" }],
      type: "input",
      attrs: {
        placeholder: "请输入设备名",
      },
    },
    {
      label: "存放位置",
      prop: "location",
      rules: [{ required: true, message: "存放位置不能为空", trigger: "blur" }],
      type: "input",
      attrs: {
        placeholder: "请输入存放位置",
      },
    },
    {
      label: "总数量",
      prop: "number",
      rules: [{ required: true, message: "总数量不能为空", trigger: "blur" }],
      type: "input",
      attrs: {
        placeholder: "请输入总数量",
      },
    },
    {
      label: "是否为消耗品",
      prop: "isSupplies",
      type: "switch",
      attrs: {
        activeText: "是",
        inactiveText: "否",
        activeValue: true,
        inactiveValue: false,
      },
      initialValue: false,
    },

  ],
};

// 如果有异步数据会修改配置的，推荐用reactive包裹，而纯静态配置的可以直接导出
export default reactive(modalConfig);
