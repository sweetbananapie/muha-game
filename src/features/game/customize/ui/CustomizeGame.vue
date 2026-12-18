<script setup lang="ts">
import { Options } from "@/shared/lib/the-fly-game";
import { reactive, ref } from "vue";

// const settings = reactive<Options>({
//   /** Размер поля (по умолчанию 5x5) */
//   fieldSize: 5,

//   /** Количество ловушек для мух (по умолчанию 0) */
//   trapsCount: 0,
//   /** Где спавнятся ловушки для мух */
//   trapsSpawnStrategy: "random",
//   /** Если стратегия custom, то эти позиции ловушек для мух используются */
//   // customTrapsSpawnPositions: undefined,

//   /** Количество мух (по умолчанию 1) */
//   fliesCount: 1,
//   /** Где спавнятся мухи */
//   fliesSpawnStrategy: "random",
//   /** Если стратегия custom, то эти позиции мух используются */
//   // customFliesSpawnPositions: false,
//   /** Сколько мух делают ход за одну итерацию */
//   movementStrategy: "one",

//   /** Можно ли мухам двигаться по диагонали */
//   allowDiagonalMoves: false,
//   /** Можно ли мухам сталкиваться друг с другом. Предупреждение: этот параметр не влияет на поведение мухи, если она шагает в ловушку или за пределы поля, даже если на координате уже есть муха */
//   allowFliesCollisions: false,
// });

const settings = defineModel<Options>("settings", { required: true });

const emits = defineEmits(["saved", "back"]);

const handleSaved = () => {
  emits(`saved`);
};
const handleBack = () => {
  emits(`back`);
};
</script>

<template>
  <div class="relative flex-grow-0 flex-shrink-1 overflow-y-auto text-center">
    <h1 class="text-lg mb-2">Мои настройки игры</h1>
    <div class="mb-5 opacity-80">
      Не влияет на уровень и кол-во побед подряд
    </div>
    <div class="mb-5 opacity-80">
      (Осторожно, игру можно сломать, если настроить неаккуратно!)
    </div>

    <label class="block mb-3">
      <div>
        Размер поля
        <span class="text-sm">(по умолчанию 5x5)</span>
      </div>
      <input
        type="number"
        class="bg-gray-200 dark:bg-gray-700 border border-gray-500 w-full rounded-md mt-2 p-2 text-center mb-4"
        v-model.number="settings.fieldSize"
        placeholder="5"
      />
    </label>
    <label class="block mb-3">
      <div>
        Минимальное кол-во ходов мухи
        <div class="text-sm">(по умолчанию 3)</div>
      </div>
      <input
        type="number"
        class="bg-gray-200 dark:bg-gray-700 border border-gray-500 w-full rounded-md mt-2 p-2 text-center mb-4"
        v-model.number="settings.fliesMinimumSteps"
        placeholder="3"
      />
    </label>
    <label class="block mb-3">
      <div>
        Количество ловушек для мух <span class="text-sm">(по умолчанию 0)</span>
      </div>
      <input
        type="number"
        class="bg-gray-200 dark:bg-gray-700 border border-gray-500 w-full rounded-md mt-2 p-2 text-center mb-4"
        v-model.number="settings.trapsCount"
        placeholder="0"
      />
    </label>

    <!-- <label class="block mb-3">
      <div>Где спавнятся ловушки для мух</div>
      <input
        type="number"
        class="bg-gray-200 dark:bg-gray-700 border border-gray-500  w-full rounded-md mt-2 p-2 text-center mb-4"
        v-model="settings.trapsSpawnStrategy"
        placeholder="5"
      />
    </label> -->

    <label class="block mb-3">
      <div>
        Количество мух
        <span class="text-sm">(по умолчанию 1)</span>
      </div>
      <input
        type="number"
        :min="1"
        class="bg-gray-200 dark:bg-gray-700 border border-gray-500 w-full rounded-md mt-2 p-2 text-center mb-4"
        v-model="settings.fliesCount"
        placeholder="1"
      />
    </label>
    <!-- <label class="block mb-3">
      <div>Где спавнятся мухи</div>
      <input
        type="number"
        class="bg-gray-200 dark:bg-gray-700 border border-gray-500  w-full rounded-md mt-2 p-2 text-center mb-4"
        v-model="settings.fliesSpawnStrategy"
        placeholder="5"
      />
    </label> -->
    <!-- <label class="block mb-3">
      <div>Сколько мух делают ход за одну итерацию</div>
      <select
        name="movementStrategy"
        v-model="settings.movementStrategy"
        class="bg-gray-200 dark:bg-gray-700 border border-gray-500  w-full rounded-md mt-2 p-2 text-center mb-4"
      >
        <option
          v-for="item in [
            'все за один ход',
            'одна случайная',
            'одна или несколько случайных',
            'одна за ход',
          ]"
          :value="item"
        >
          {{ item }}
        </option>
      </select>
    </label> -->

    <label class="block mb-3">
      <div>Можно ли мухам двигаться по диагонали</div>
      <span class="text-sm">(по умолчанию нет)</span>
      <select
        name="movementStrategy"
        v-model="settings.allowDiagonalMoves"
        class="bg-gray-200 dark:bg-gray-700 border border-gray-500 w-full rounded-md mt-2 p-2 text-center mb-4"
      >
        <option
          v-for="item in [
            { title: 'Да', value: true },
            { title: 'Нет', value: false },
          ]"
          :value="item.value"
        >
          {{ item.title }}
        </option>
      </select>
    </label>

    <label class="block mb-3">
      <div>Может ли несколько мух быть в одной клетке</div>
      <div class="text-sm">
        <span class="text-sm">(по умолчанию нет)</span>
      </div>
      <div class="text-sm">
        * этот параметр не влияет на поведение мухи, если она летит в ловушку, в
        которой уже есть другая муха
      </div>
      <select
        name="movementStrategy"
        v-model="settings.allowFliesCollisions"
        class="bg-gray-200 dark:bg-gray-700 border border-gray-500 w-full rounded-md mt-2 p-2 text-center mb-4"
      >
        <option
          v-for="item in [
            { title: 'Нет', value: false },
            { title: 'Да', value: true },
          ]"
          :value="item.value"
        >
          {{ item.title }}
        </option>
      </select>
    </label>
  </div>

  <div class="flex flex-col gap-4 justify-center py-4 mt-auto">
    <button
      @click="handleBack"
      class="p-2 border-4 rounded-lg border-my-purple text-my-purple font-bold"
    >
      {{ "Отмена" + (Math.random() < 0.02 ? "! Галя!" : "") }}
    </button>
    <button
      @click="handleSaved"
      class="p-2 border-4 rounded-lg border-my-green text-my-green font-bold"
    >
      Начать игру!
    </button>
  </div>
</template>
