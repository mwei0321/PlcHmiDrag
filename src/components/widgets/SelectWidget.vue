<template>
    <div class="select-widget">
        <el-select v-model="value" placeholder="请选择">
            <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value"></el-option>
        </el-select>
    </div>
</template>

<script lang="ts" setup name="SelectWidget">
import type { WidgetSchema } from "@/types/widget_types";
import { onMounted } from "vue";
import { useRouter } from "vue-router";

const value = ref('')
const options = ref([
    { label: '选项一', value: '1' },
    { label: '选项二', value: '2' },
    { label: '选项三', value: '3' },
])

const props = defineProps<{
    widget: WidgetSchema
}>();

const router = useRouter()

onMounted(() => {
    console.log('SelectWidget', router)
})

</script>

<style scoped></style>