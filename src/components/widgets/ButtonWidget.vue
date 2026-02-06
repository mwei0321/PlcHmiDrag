<template>
    <el-button type="primary" :style="dataW.style" @click="handleClick" @mousedown.stop>
        {{ dataW.title || '按钮' }}
    </el-button>
</template>

<script lang="ts" setup name="ButtonWidget">
import type { WidgetSchema } from "@/types/widget_types";
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";

const dataW = computed(() => props.widget)

const props = defineProps<{
    widget: WidgetSchema
}>();

const router = useRouter();

// 处理按钮点击事件
const handleClick = (event: Event) => {
    event.stopPropagation();

    // 检查是否有自定义动作配置
    if (props.widget.customProps && props.widget.customProps.buttonAction) {
        const action = props.widget.customProps.buttonAction;
        switch (action.function) {
            case 'jump':
                // 跳转到指定页面
                if (action.jumpPage) {
                    // 使用setTimeout来避免阻塞UI线程
                    setTimeout(() => {
                        router.push(action.jumpPage);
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
    min-width: 80px;
}
</style>