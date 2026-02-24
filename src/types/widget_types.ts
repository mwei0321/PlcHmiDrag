// 组件类型枚举
export enum WidgetType {
    INPUT = 'InputWidget',
    SELECT = 'SelectWidget',
    BUTTON = 'ButtonWidget',
    CONTAINER = 'ContainerWidget',
}

// 组件样式接口
interface WidgetStyles {
    top?: number
    left?: number
    width?: number // 宽度
    height?: number // 高度
    zIndex?: number // z-index值
    color?: string // 字体颜色
    backgroundColor?: string // 背景色
    fontSize?: number // 字体大小
    border?: string // 边框
    borderRadius?: string // 圆角
    textAlign?: string // 文本对齐方式
    padding?: string // 内边距
    margin?: string // 外边距
}

// plc通信地址接口
interface PlcAddr {
    tag: string
    addr: string
    dataType: string
}

// 组件基本接口
interface WidgetBase {
    title: string // 组件标题
    type: WidgetType // 组件类型
    widget: string // 组件名称
    value?: string | number // 组件值，可以是字符串或数字
}

// 组件基础接口
interface WidgetSchema {
    id: string // 唯一标识
    Base: WidgetBase
    plcAddr: PlcAddr // 通信地址
    styles: WidgetStyles
    customProps?: Record<string, unknown>
}

// 创建代码接口请求参数
interface CodeGreateDataReq {
    id: string // 唯一标识
    Base: WidgetBase
    plcAddr: PlcAddr // 通信地址
    styles: string
    customProps?: Record<string, unknown>
}

export type { CodeGreateDataReq, PlcAddr, WidgetSchema, WidgetStyles }

