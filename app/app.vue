<script setup>
useHead({
  htmlAttrs: {
    lang: 'zh-CN'
  }
})

const title = '轻记账 - 快速记账入口'
const description = '3秒记账，专注当下。轻量级网页记账工具，数据自动同步至云表格。'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description
})
</script>

<template>
  <UApp>
    <NuxtPage />
  </UApp>
</template>
