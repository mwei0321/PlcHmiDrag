<template>
    <div class="container-widget">
        <slot></slot>
    </div>
</template>

<script lang="ts" setup name="ContainerWidget">
import { onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter()

onMounted(() => {
    console.log('ContainerWidget', router)
})

</script>

<style scoped></style>