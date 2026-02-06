<template>
    <el-select v-model="value" placeholder="请选择" class="widget-select">
        <el-option v-for="item in selectOptions" :key="item.value" :label="item.label" :value="item.value"></el-option>
    </el-select>
</template>

<script lang="ts" setup name="SelectWidget">
import type { WidgetSchema } from "@/types/widget_types";
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const value = ref('')

const props = defineProps<{
    widget: WidgetSchema
}>();

// 从widget的customProps中获取options，如果没有则使用默认值
const selectOptions = computed(() => {
    if (props.widget.customProps && props.widget.customProps.options) {
        return props.widget.customProps.options;
    }
    // 默认选项
    return [
        { label: '选项1', value: '1' },
    ];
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
</style>