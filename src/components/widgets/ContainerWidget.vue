<template>
    <div class="container-widget" :style="widgetStyle as any">
        <slot></slot>
    </div>
</template>

<script lang="ts" setup name="ContainerWidget">
import type { WidgetSchema } from '@/types/widget_types';
import { computed } from 'vue';

const props = defineProps<{
    widget: WidgetSchema
}>();

// 计算样式属性
const widgetStyle = computed(() => {
    if (!props.widget.styles) {
        return {};
    }

    // 将styles对象转换为CSS样式
    const { left, top, width, height, zIndex, color, backgroundColor, border, borderRadius, fontSize, textAlign, padding, margin } = props.widget.styles;
    return {
        position: 'absolute' as const,
        left: left !== undefined ? `${left}px` : '0px',
        top: top !== undefined ? `${top}px` : '0px',
        width: width !== undefined ? `${width}px` : '200px',
        height: height !== undefined ? `${height}px` : '40px',
        zIndex: zIndex !== undefined ? zIndex : 1,
        color: color,
        backgroundColor: backgroundColor,
        border: border,
        borderRadius: borderRadius,
        fontSize: fontSize !== undefined ? `${fontSize}px` : '14px',
        textAlign: textAlign,
        padding: padding,
        margin: margin
    };
});
</script>

<style scoped>
.container-widget {
    border: 1px dashed #ccc;
}
</style>