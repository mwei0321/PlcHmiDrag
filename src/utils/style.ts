import type { WidgetStyles } from '@/types/widget_types';

const px = ['height', 'width', 'top', 'left', 'right', 'bottom', "font-size"]

// 序列化样式
function serializeStyles(styles: WidgetStyles): string {
    const cssProperties: string[] = [];

    // 加px
    for (const [key, value] of Object.entries(styles)) {
        if (value === undefined || value === null || value === '' || key === 'position') continue;

        // 转换 camelCase 到 kebab-case
        const cssKey = key.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
        // 加px
        if (px.indexOf(cssKey) !== -1) {
            cssProperties.push(`${cssKey}: ${value}px`);
        } else {
            cssProperties.push(`${cssKey}: ${value}`);
        }
    }
    // 默认绝对定位
    cssProperties.push('position: absolute');

    return cssProperties.join('; ');
}


// 数字类型的属性列表
const NUMBER_STYLES = new Set([
    'top', 'left', 'width', 'height', 'zIndex', 'fontSize'
]);
// 解析样式字符串到styles对象
function parseStyleString(styleStr: string): WidgetStyles {
    // 处理空字符串
    if (!styleStr || !styleStr.trim()) {
        return {};
    }

    const stylePairs = styleStr.split(';');
    const newStyles: Partial<WidgetStyles> = {};

    for (const pair of stylePairs) {
        // 跳过空字符串
        if (!pair.trim()) continue;

        const [key, value] = pair.split(':');
        if (key && value) {
            const trimmedKey = key.trim().replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
            const trimmedValue = value.trim();

            // 只处理 WidgetStyles 接口中定义的属性
            if (isValidStyleKey(trimmedKey)) {
                // 根据属性类型转换值
                if (NUMBER_STYLES.has(trimmedKey)) {
                    // 尝试转换为数字，如果失败则忽略
                    const numValue = parseFloat(trimmedValue);
                    if (!isNaN(numValue)) {
                        (newStyles as any)[trimmedKey] = numValue;
                    } else {
                        (newStyles as any)[trimmedKey] = trimmedValue;
                    }
                } else {
                    (newStyles as any)[trimmedKey] = trimmedValue;
                }
            }
        }
    }

    return newStyles as WidgetStyles;
}

// 检查是否为有效的样式键
function isValidStyleKey(key: string): key is keyof WidgetStyles {
    const validKeys: (keyof WidgetStyles)[] = [
        'top', 'left', 'width', 'height', 'zIndex', 'color',
        'backgroundColor', 'border', 'borderRadius', 'fontSize',
        'textAlign', 'padding', 'margin'
    ];
    return validKeys.includes(key as keyof WidgetStyles);
}

export { parseStyleString, serializeStyles };

