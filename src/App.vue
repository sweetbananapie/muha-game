<script setup lang="ts"></script>

<template>
  <div
    class="fixed top-0 left-0 right-0 bottom-[1px] overflow-hidden bg-white dark:bg-gray-800 text-gray-600 dark:text-white"
  >
    <div class="absolute inset-0 overflow-auto">
      <div class="!h-full max-w-[450px] p-4 mx-auto flex flex-col">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>
