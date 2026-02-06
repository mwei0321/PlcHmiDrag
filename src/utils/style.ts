const px = ['height', 'width', 'top', 'left', 'right', 'bottom']

// 序列化样式
function serializeStyles(styles: Record<string, string>): string {
    const cssProperties: string[] = [];

    // 加px
    for (const [key, value] of Object.entries(styles)) {
        if (value === undefined || value === null || value === '' || key === 'position') continue;

        // 转换 camelCase 到 kebab-case
        const cssKey = key.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
        // 加px
        if (px.indexOf(cssKey)) {
            cssProperties.push(`${cssKey}: ${value}px`);
        } else {
            cssProperties.push(`${cssKey}: ${value}`);
        }
    }
    // 默认绝对定位
    cssProperties.push('position: absolute');

    return cssProperties.join('; ');
}


// 解析样式字符串到styles对象
function parseStyleString(styleStr: string): Record<string, string> {
    const stylePairs = styleStr.split(';');
    const newStyles: Record<string, string> = {};

    for (const pair of stylePairs) {
        const [key, value] = pair.split(':');
        if (key && value) {
            const trimmedKey = key.trim().replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
            newStyles[trimmedKey] = value.trim();
        }
    }

    return newStyles;
}

export { parseStyleString, serializeStyles };

