<template>
    <el-input class="widget-input" :="dataW.value" :style="widget.style"></el-input>
</template>

<script lang="ts" setup name="InputWidget">
import type { WidgetSchema } from '@/types/widget_types';

const dataW = computed(() => props.widget)

// 定义props接收widget数据
interface Props {
    widget: WidgetSchema;
}

const props = defineProps<Props>();
const { widget } = toRefs(props);

</script>

<style scoped>
.widget-input {
    max-width: 120px;
}
</style>