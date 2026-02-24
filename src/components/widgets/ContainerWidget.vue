<template>
    <div class="container-widget" :style="widgetStyle as any" @mouseenter="showDeleteBtn = true" @mouseleave="showDeleteBtn = false">
        <div class="container-controls" v-if="showDeleteBtn" style="position: absolute; top: -20px; right: 0; display: flex; gap: 4px;">
            <button class="delete-btn" @click.stop="deleteWidget" title="删除组件" style="background: #ff4d4f; color: white; border: none; border-radius: 4px; width: 20px; height: 20px; cursor: pointer; font-size: 12px;">
                ×
            </button>
        </div>
        <slot></slot>
    </div>
</template>

<script lang="ts" setup name="ContainerWidget">
import { useEditorStore } from '@/stores/editor';
import type { WidgetSchema } from '@/types/widget_types';
import { computed, ref } from 'vue';

const props = defineProps<{
    widget: WidgetSchema
}>();

const showDeleteBtn = ref(false);
const editorStore = useEditorStore();

// 删除当前组件
const deleteWidget = () => {
    editorStore.deleteWidget(props.widget.id);
};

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
    position: relative;
}

.container-widget:hover {
    border: 1px dashed #409eff;
}
</style>