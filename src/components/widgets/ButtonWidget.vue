<template>
    <el-button type="primary" :style="widgetStyle" @click="handleClick" @mousedown.stop>
        {{ buttonText }}
    </el-button>
</template>

<script lang="ts" setup name="ButtonWidget">
import type { WidgetSchema } from "@/types/widget_types";
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";

const props = defineProps<{
    widget: WidgetSchema
}>();

// 计算按钮文本
const buttonText = computed(() => props.widget.Base?.title || '按钮');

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
        width: width !== undefined ? `${width}px` : '80px',
        height: height !== undefined ? `${height}px` : '32px',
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

const router = useRouter();

// 处理按钮点击事件
const handleClick = (event: Event) => {
    event.stopPropagation();

    // 检查是否有自定义动作配置
    if (props.widget.customProps && props.widget.customProps.buttonAction) {
        const action: { function: string; jumpPage?: string; toggleVariable?: string } = props.widget.customProps.buttonAction as any;
        switch (action.function) {
            case 'jump':
                // 跳转到指定页面
                if (action.jumpPage) {
                    // 使用setTimeout来避免阻塞UI线程
                    setTimeout(() => {
                        router.push(action.jumpPage!);
                    }, 0);
                }
                break;
            case 'toggle':
                // 开关功能，这里可以根据需要实现具体逻辑
                console.log(`切换变量 ${action.toggleVariable}`);
                break;
            case 'submit':
                // 提交功能，这里可以根据需要实现具体逻辑
                console.log('提交操作');
                break;
            case 'other':
                // 其他功能
                console.log('执行其他操作');
                break;
            default:
                console.log('未知功能');
        }
    } else {
        // 默认行为
        console.log('默认按钮点击');
    }
}

onMounted(() => {
})

</script>

<style scoped>
.el-button {
    width: 80px;
}
</style>