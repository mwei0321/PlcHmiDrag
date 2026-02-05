<template>
    <div class="footer-container" style="text-align: center; padding: 10px 0; background-color: #f5f5f5;">
        <div class="footer-text">Copyright © 2021 - 2022 <a href="https://github.com/yunyoujun">YunYouJun</a> All Rights Reserved.</div>
    </div>
</template>

<script setup name="Footer">
</script>

<style scoped>
.footer-container {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 999;
    flex-shrink: 0;
}

.footer-text {
    color: #666;
    font-size: 12px;
}
</style>