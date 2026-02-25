<template>
    <el-input class="widget-input" v-model="inputValue" :style="widgetStyle"></el-input>
</template>

<script lang="ts" setup name="InputWidget">
import type { WidgetSchema } from '@/types/widget_types';
import { computed, toRefs } from 'vue';

// 定义props接收widget数据
const props = defineProps<{
    widget: WidgetSchema
}>();

const { widget } = toRefs(props);

// 创建一个计算属性来获取widget的值
const inputValue = computed({
    get: () => props.widget.base.value || '',
    set: (value) => {
        // 这里需要通过某种方式更新widget的值，但由于props不可变，需要emit事件或者通过其他方式
        console.log('Setting value:', value);
    }
});

// 计算样式属性
const widgetStyle = computed(() => {
    if (!props.widget.styles) {
        return {};
    }

    // 将styles对象转换为CSS样式
    const { left, top, width, height, zIndex, color, backgroundColor, border, borderRadius, fontSize, textAlign, padding, margin } = props.widget.styles;
    return {
        position: 'absolute',
        left: left !== undefined ? `${left}px` : '0px',
        top: top !== undefined ? `${top}px` : '0px',
        width: width !== undefined ? `${width}px` : '100px',
        height: height !== undefined ? `${height}px` : '30px',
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
.widget-input {
    width: 120px;
}
</style>