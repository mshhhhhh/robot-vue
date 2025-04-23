// import UserAPI, { type UserForm } from "@/api/system/user";
import type { IModalConfig } from "@/components/CURD/types";
import { DeviceEnum } from "@/enums/DeviceEnum";
import { useAppStore } from "@/store";

const modalConfig: IModalConfig = {
  pageName: "sys:user",
  component: "drawer",
  drawer: {
    title: "修改设备",
    size: useAppStore().device === DeviceEnum.MOBILE ? "80%" : 500,
  },
  pk: "id",
  // formAction: function (data) {
  //   return UserAPI.update(data.id as number, data);
  // },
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
        activeValue: false,
        inactiveValue: false,
      },
    },
  ],
};

export default reactive(modalConfig);
