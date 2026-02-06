// 组件类型枚举
export enum WidgetType {
    INPUT = 'InputWidget',
    SELECT = 'SelectWidget',
    BUTTON = 'ButtonWidget',
    CONTAINER = 'ContainerWidget'
}

// 组件基础接口
interface WidgetSchema {
    id: string           // 唯一标识
    title: string           // 组件标题
    type: WidgetType     // 组件类型
    widget: string // 组件名称
    value?: any            // 组件值
    tag?: string
    addr?: string
    data_type?: string // 数据类型
    style: string
    top: number          // 位置信息
    left: number         // 位置信息
    customProps?: Record<string, any>; // 自定义属性
}

export type { WidgetSchema }
