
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
    addr?: string
    style: string
}

// 序列化样式
function serializeStyles(styles: Record<string, string>): string {
    const cssProperties: string[] = [];

    // 特殊处理 position，因为 Widget 通常需要绝对定位
    cssProperties.push('position: absolute');

    for (const [key, value] of Object.entries(styles)) {
        if (value === undefined || value === null || value === '') continue;

        // 转换 camelCase 到 kebab-case
        const cssKey = key.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
        cssProperties.push(`${cssKey}: ${value}`);
    }

    return cssProperties.join('; ');
}


export { serializeStyles }
export type { WidgetSchema }

