<script setup lang="ts">
import { computed, ref } from "vue";
import { useProgress } from "@/entities/game";

const emit = defineEmits(["customize", "start"]);
const progress = useProgress();
const showInstructionsModal = ref(false);
const showLevelModal = ref(false);

const progressWidth = computed(() => {
  return `${Math.min(
    ((progress.winsRecord.value % progress.LEVEL_UP_WINS) /
      progress.LEVEL_UP_WINS) *
      100,
    100
  ).toFixed(0)}%`;
});
const progressText = computed(() => {
  return `${progress.winsRecord.value % progress.LEVEL_UP_WINS} / ${
    progress.LEVEL_UP_WINS
  }`;
});

function getDayWord(days: number) {
  if (days % 10 === 1 && days % 100 !== 11) {
    return "день";
  } else if (
    [2, 3, 4].includes(days % 10) &&
    ![12, 13, 14].includes(days % 100)
  ) {
    return "дня";
  } else {
    return "дней";
  }
}

// Массив поздравлений для первых 7 дней
const basicMessages = [
  "Так держать!",
  "Вы великолепны!",
  "Вас не остановить!",
  "Вы на верном пути!",
  "Вы вдохновляете!",
  "Вашему упорству можно только позавидовать!",
  "Это только начало великих дел!",
];

// Массив вдохновляющих сообщений для дней больше 60
const inspiringMessages = [
  "Невероятно!",
  "Вы уже на вершине!",
  "Вы доказали себе, что способны на всё!",
  "Это просто впечатляюще!",
  "Вы вдохновляете!",
  "Ваши достижения поражают!",
  "Вы делаете невозможное возможным!",
];

// Функция для получения поздравления в зависимости от дня
function getCongratulationMessage(days: number): string {
  if (days <= 60) {
    // Цикл из 7 сообщений для дней до 60
    return basicMessages[(days - 1) % 7];
  } else {
    // Цикл из 7 вдохновляющих сообщений для дней выше 60
    return inspiringMessages[(days - 1) % 7];
  }
}
</script>

<template>
  <div class="relative flex-grow-0 flex-shrink-1 overflow-auto">
    <!-- Header -->
    <div class="text-center mb-8">
      <h1 class="text-3xl">Тренажер &laquo;Муха&raquo;</h1>
    </div>

    <!-- Current Level and Progress -->
    <div
      class="w-full max-w-md bg-white dark:bg-gray-800 shadow-lg rounded-xl border border-gray-400 dark:border-gray-400 p-6 text-center"
    >
      <!-- <div class="flex justify-between items-center mb-4">
        <span class="font-semibold ">Текущий уровень:</span>
        <span class="font-bold text-my-purple">{{
          progress.selectedLevel.value
        }}</span>
      </div> -->
      <div class="text-2xl text-center text-my-green">
        <span>
          <template v-if="progress.level.value >= progress.MAX_LEVEL">
            Максимальный уровень
          </template>
          <template v-else> {{ progress.level.value }} уровень </template>
        </span>
        <div
          v-if="progress.maxAchievedLevel.value > progress.MIN_LEVEL"
          class="inline-block w-6 h-6 settings-icon relative top-[5px] animate-rotate"
          @click="showLevelModal = true"
        ></div>
      </div>
      <div v-if="progress.level.value < progress.MAX_LEVEL" class="my-4">
        <div class="text-md mb-4">
          Побед подряд до следующего уровня:
          <span class="text-nowrap">{{ progressText }}</span>
        </div>
        <div class="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-4">
          <div
            class="bg-my-green h-4 rounded-full"
            :style="{ width: progressWidth }"
          ></div>
        </div>
      </div>
    </div>

    <div
      v-if="progress.daysGameOpened.value > 1"
      class="w-full max-w-md bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 text-center"
    >
      <p>
        Вы занимаетесь с нами уже {{ progress.daysGameOpened.value }}
        {{ getDayWord(progress.daysGameOpened.value) }}!
      </p>
      <p>{{ getCongratulationMessage(progress.daysGameOpened.value) }}</p>
    </div>
  </div>

  <div class="flex flex-col gap-4 justify-center py-4 mt-auto">
    <button
      class="w-full p-2 border-4 rounded-lg border-my-purple text-my-purple font-bold"
      @click="showInstructionsModal = true"
    >
      Как и&nbsp;зачем играть?
    </button>
    <button
      v-if="progress.canPlayCustomGames.value"
      class="w-full p-2 border-4 rounded-lg border-my-purple text-my-purple font-bold"
      @click="emit('customize')"
    >
      Играть на&nbsp;моих правилах
    </button>
    <button
      class="w-full p-2 border-4 rounded-lg border-my-green text-my-green font-bold"
      @click="emit('start')"
    >
      Начать игру!
    </button>
  </div>

  <div
    v-show="showInstructionsModal"
    class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50"
    @click.self="showInstructionsModal = false"
  >
    <div
      class="flex flex-col bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 w-[400px] max-h-[calc(100vh_-_40px)] max-w-[calc(100vw_-_40px)] overflow-y-auto"
    >
      <p class="flex-grow flex-shrink overflow-y-auto mb-4">
        <b>&laquo;Муха&raquo;</b>&nbsp;&mdash; древняя игра, которую играли
        в&nbsp;секретных спецслужбах для тренировки пространственного мышления.
        <br />
        <br />
        Говорят, уже за&nbsp;2&nbsp;месяца можно развить почти фотографическую
        память!
        <br />
        <br />
        Вы&nbsp;запоминаете положение мухи и&nbsp;начинаете игру. Муха станет
        невидимой. Игра будет озвучивать смещения мухи, а&nbsp;ваша
        задача&nbsp;&mdash; визуализировать и ответить, в&nbsp;какой клетке она
        сейчас находится: в&nbsp;паутине или в&nbsp;воздухе.
      </p>
      <div>
        <button
          class="w-full p-2 border-4 rounded-lg border-my-green text-my-green font-bold"
          @click="showInstructionsModal = false"
        >
          Понятно!
        </button>
      </div>
    </div>
  </div>

  <div
    v-show="showLevelModal"
    class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50"
    @click.self="showLevelModal = false"
  >
    <div
      class="flex flex-col text-center bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 w-[400px] max-h-[calc(100vh_-_40px)] max-w-[calc(100vw_-_40px)] overflow-y-auto"
    >
      <div class="font-bold mb-2">Выбор уровня сложности</div>
      <div class="opacity-80 text-sm mb-4">
        (После нажатия количество побед подряд сбросится до&nbsp;0)
      </div>

      <div
        class="flex-shrink flex-grow overflow-y-auto mb-4 flex flex-col gap-2"
      >
        <template v-for="level in progress.MAX_LEVEL">
          <div
            :class="{
              hidden: level > progress.maxAchievedLevel.value,
              'opacity-100': level <= progress.maxAchievedLevel.value,
              '!opacity-100 text-my-green text-lg':
                level === progress.level.value,
            }"
            @click="
              () => {
                if (level <= progress.maxAchievedLevel.value) {
                  if (progress.level.value !== level) {
                    progress.winsRecord.value = 0;
                  }
                  progress.level.value = level;
                  showLevelModal = false;
                }
              }
            "
          >
            {{ level }} уровень
          </div>
        </template>
      </div>

      <button
        class="w-full mt-4 p-2 border-4 rounded-lg border-my-purple text-my-purple font-bold"
        @click="showLevelModal = false"
      >
        {{ "Отмена" + (Math.random() < 0.02 ? "! Галя!" : "") }}
      </button>
    </div>
  </div>
</template>
<style>
.settings-icon {
  background: transparent center no-repeat;

  mask: url(../../../../shared/assets/images/settings.svg) no-repeat center;
  mask-size: 100%;
  @apply bg-my-purple opacity-80;
}

@keyframes rotate {
  0% {
    transform: rotate(0deg);
  }
  20% {
    transform: rotate(90deg);
  }
  100% {
    transform: rotate(90deg);
  }
}

.animate-rotate {
  animation: rotate 3.5s linear infinite;
}
</style>
