<template>
    <div class="content">
        <router-view></router-view>
    </div>
</template>


<script setup lang="ts" name="Content">
</script>

<style scoped>
.content {
    flex: 1;
    position: relative;
    overflow: auto;
}
</style>