<template>
    <el-button type="primary" :style="dataW.style">{{ dataW.title || 'Button' }}</el-button>
</template>

<script lang="ts" setup name="ButtonWidget">
import type { WidgetSchema } from "@/types/widget_types";
import { onMounted } from "vue";
import { useRouter } from "vue-router";

const dataW = computed(() => props.widget)

const props = defineProps<{
    widget: WidgetSchema
}>();
const router = useRouter()

onMounted(() => {
    console.log('ButtonWidget', router)
})

</script>

<style scoped></style>