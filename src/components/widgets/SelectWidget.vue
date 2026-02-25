<template>
    <el-select v-model="selectValue" placeholder="请选择" class="widget-select" :style="widgetStyle">
        <el-option v-for="item in selectOptions" :key="item.value" :label="item.label" :value="item.value"></el-option>
    </el-select>
</template>

<script lang="ts" setup name="SelectWidget">
import type { WidgetSchema } from "@/types/widget_types";
import { computed, onMounted, toRefs } from "vue";
import { useRouter } from "vue-router";

const props = defineProps<{
    widget: WidgetSchema
}>();

const { widget } = toRefs(props);

// 使用计算属性来处理选中值的双向绑定
const selectValue = computed({
    get: () => props.widget.base.value || '',
    set: (value) => {
        console.log('Setting select value:', value);
        // 这里需要通过emit或其他方式更新值
    }
});

// 从widget的customProps中获取options，如果没有则使用默认值
const selectOptions = computed(() => {
    if (props.widget.customProps && props.widget.customProps.options) {
        return props.widget.customProps.options as { label: string; value: string }[];
    }
    // 默认选项
    return [
        { label: '选项1', value: '1' },
    ];
});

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
        width: width !== undefined ? `${width}px` : '120px',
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

const router = useRouter()

onMounted(() => {
    console.log('SelectWidget', router)
})
</script>

<style scoped>
.widget-select {
    width: 120px;
}

:deep(.el-select__wrapper) {
    height: 100% !important;
}
</style>