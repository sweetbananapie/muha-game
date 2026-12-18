<template>
  <div
    v-if="currentMessage"
    class="absolute top-1/2 left-1/2 z-50 p-4 bg-my-purple text-white rounded-lg shadow-lg text-center whitespace-pre-line"
    :class="{ 'animate-fade-out': fadingOut, visible: !fadingOut }"
    style="transform: translate(-50%, -50%); transform-origin: top left"
    @animationend="handleAnimationEnd"
  >
    {{ currentMessage }}
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import playText from "../lib/play-text";

const props = defineProps<{
  messages: string[]; // Массив строк для отображения
  duration?: number; // Продолжительность отображения одного сообщения в мс
}>();

const currentMessage = ref<string | null>(null);
const fadingOut = ref(false);
let messageIndex = 0; // Индекс текущего сообщения
let timer: ReturnType<typeof setTimeout> | null = null;

// Функция для показа следующего сообщения
const showNextMessage = () => {
  if (messageIndex < props.messages.length) {
    currentMessage.value = props.messages[messageIndex];
    playText(currentMessage.value!);
    fadingOut.value = false;

    // Устанавливаем таймер на завершение текущего сообщения
    timer = setTimeout(() => {
      fadingOut.value = true; // Запуск анимации исчезновения
    }, props.duration || 1000); // Используем длительность из props
  } else {
    currentMessage.value = null; // Очистка, если все сообщения показаны
    messageIndex = 0;
  }
};

// Событие завершения анимации
const handleAnimationEnd = () => {
  if (fadingOut.value) {
    messageIndex++;
    showNextMessage(); // Показываем следующее сообщение
  }
};

// Отслеживаем изменения в массиве сообщений
watch(
  () => props.messages,
  (newMessages) => {
    if (newMessages.length > 0) {
      messageIndex = 0; // Сбрасываем индекс
      clearTimeout(timer as any); // Очищаем предыдущие таймеры
      showNextMessage(); // Начинаем показ новых сообщений
    }
  },
  { immediate: true }
);
</script>

<style scoped>
@keyframes fadeOut {
  from {
    opacity: 0.8;
    transform: scale(1) translate(-50%, -50%);
  }
  to {
    opacity: 0;
    transform: scale(1.2) translate(-50%, -50%); /* Увеличение при исчезновении */
  }
}
.animate-fade-out {
  animation: fadeOut 0.5s ease-in-out forwards;
}
.visible {
  opacity: 0.8;
}
</style>
