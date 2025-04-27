
import type { ISearchConfig } from "@/components/CURD/types";

const searchConfig: ISearchConfig = {
  pageName: "sys:user",
  formItems: [
    {
      type: 'input',
      label: '关键字',
      prop: 'name',
      attrs: {
        placeholder: '请输入设备名称',
        clearable: true,
        style: {
          width: '200px',
        },
      },

    },
    {
      type: "select",
      label: "是否为消耗品",
      prop: "isSupplies",
      attrs: {
        placeholder: "全部",
        clearable: true,
        style: {
          width: "100px",
        },
      },
      options: [
        { label: "是", value: 1 },
        { label: "否", value: 0 },
      ],
    },
    {
      type: "date-picker",
      label: "录入时间",
      prop: "times",
      attrs: {
        type: "daterange",
        "range-separator": "~",
        "start-placeholder": "开始时间",
        "end-placeholder": "截止时间",
        "value-format": "YYYY-MM-DD",
        style: {
          width: "240px",
        },
      },

    },
  ],
};

export default searchConfig;
