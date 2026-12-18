<script setup lang="ts">
import { computed, ref } from "vue";

import type { Options, Coordinate, Fly } from "@/shared/lib/the-fly-game";

import Message from "@/shared/ui/Message.vue";

const props = defineProps<{
  fieldSize: number;
  flies: Fly[];
  traps: Coordinate[];
  nextStep: () => string[] | undefined;
  countWinsAndLoses: boolean;
}>();

const step = ref(0); // TODO взять из движка

const visible = defineModel("visible", { required: true });
const messages = ref<string[]>([]);
messages.value = ['Запомните положение мухи и нажмите "Поехали!"'];

const isSameCoordinate = (a: Coordinate, b: Coordinate): boolean => {
  return a.x === b.x && a.y === b.y;
};

const checkCatch = () =>
  props.flies.some((item) => item.isInTrap || item.isOutside);
const checkFree = () =>
  props.flies.every((item) => !item.isInTrap && !item.isOutside);

const singleFly = computed(() => props.flies.length === 1);

const gameOver = computed(() =>
  props.flies.every((fly) => fly.isInTrap || fly.isOutside)
);

const isTakenCoordinate = (
  targetCoord: Coordinate,
  takenCoords: Coordinate[]
): boolean => {
  return takenCoords.some((trapCoords) =>
    isSameCoordinate(targetCoord, trapCoords)
  );
};

const range = (start: number, end: number): number[] => {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};

const isEdgeCell = (x: number, y: number) => {
  return x === -1 || x === props.fieldSize || y === -1 || y === props.fieldSize;
};
const computeClass = ({ x, y }: Coordinate) => {
  const edge = isEdgeCell(x, y);
  const trap = isTakenCoordinate({ x, y }, props.traps);
  const fly = isTakenCoordinate(
    { x, y },
    props.flies.map(({ position }) => position)
  );

  const borderTop = y === 0;
  const borderBottom = y === props.fieldSize - 1;
  const borderLeft = x === 0;
  const borderRight = x === props.fieldSize - 1;

  return { trap, fly, edge, borderTop, borderBottom, borderLeft, borderRight };
};

const computeLabel = ({ x, y }: Coordinate) => {
  return props.flies
    .filter((fly) => isSameCoordinate({ x, y }, fly.position))
    .map((item) => item.id)
    .join(", ");
};

const emit = defineEmits(["leave", "win", "loose", "restart"]);

const handleStart = () => {
  visible.value = false;
  step.value++;
  messages.value = props.nextStep() || [];
  console.log(messages.value);
};

const handleLeave = () => {
  emit("leave");
};

const endOfGame = ref(false);
const handleCatch = () => {
  if (endOfGame.value) return;

  visible.value = true;
  endOfGame.value = true;
  if (checkCatch()) {
    messages.value = ["Вы выиграли"];
    if (props.countWinsAndLoses) emit("win");
  } else {
    messages.value = ["Вы проиграли\nМуха не в ловушке"];
    if (props.countWinsAndLoses) emit("loose");
  }
};

const handleFree = () => {
  if (endOfGame.value) return;

  const isFree = checkFree();
  if (isFree) {
    // messages.value =  ;
    messages.value = props.nextStep() || [];
  } else {
    visible.value = true;
    endOfGame.value = true;
    if (props.countWinsAndLoses) emit("loose");
    messages.value = ["Вы проиграли\nМуха в ловушке"];
  }
};
const handleRestart = () => {
  emit("restart");
};
</script>

<template>
  <div class="relative h-[100px]">
    <Message
      :messages="[...messages]"
      :duration="step ? 1000 : 10000"
    ></Message>
  </div>
  <div
    class="relative flex-grow-0 flex-shrink-1 overflow-auto"
    :class="{ 'eye-close': !visible, 'thin-borders': fieldSize > 4 }"
  >
    <div
      class="grid w-full"
      :style="{
        gridTemplateRows: `repeat(${fieldSize + 2}, 1fr)`,
        gridTemplateColumns: `repeat(${fieldSize + 2}, 1fr)`,
        visibility: visible ? 'visible' : 'hidden',
      }"
    >
      <template v-for="y in range(-1, fieldSize)">
        <div
          v-for="x in range(-1, fieldSize)"
          :key="`${x}-${y}`"
          :class="['cell', computeClass({ x, y }), { visible }]"
        >
          <div
            v-if="
              !singleFly &&
              flies.some((fly) => isSameCoordinate({ x, y }, fly.position))
            "
            class="wrapper-for-label"
          >
            <div class="label-text">
              {{ computeLabel({ x, y }) }}
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>

  <div class="flex flex-col gap-4 justify-center py-4 mt-auto">
    <button
      class="p-2 border-[4px] rounded-[10px] border-my-purple text-my-purple font-bold"
      @click="handleLeave"
    >
      Выйти в меню
    </button>

    <button
      v-if="step === 0"
      class="p-2 border-[4px] rounded-[10px] border-my-green text-my-green font-bold"
      @click="handleStart"
    >
      Поехали!
    </button>

    <template v-else-if="!endOfGame">
      <button
        class="p-2 border-[4px] rounded-[10px] border-my-green text-my-green font-bold"
        @click="handleCatch"
      >
        Муха в ловушке!
      </button>

      <button
        class="p-2 border-[4px] rounded-[10px] border-my-green text-my-green font-bold"
        @click="handleFree"
      >
        Муха еще летает!
      </button>
    </template>

    <template v-if="endOfGame">
      <button
        class="p-2 border-[4px] rounded-[10px] border-my-green text-my-green font-bold"
        @click="handleRestart"
      >
        Играть ещё!
      </button>
    </template>
  </div>
</template>

<style>
.cell {
  background: transparent center no-repeat;
  background-size: 90% auto, 90% auto;
  @apply w-auto aspect-square relative overflow-visible;
}
.eye-close {
  background: transparent center no-repeat;

  mask: url(../../../../shared/assets/images/eye-close.svg) no-repeat center;
  mask-size: 100 auto;
  @apply bg-my-purple opacity-80;
}

.cell {
  /* сеточка */

  /* @apply border-[4px] dark:border-gray-600; */
  @apply border-[4px] dark:border-[#967adc66] border-[#967adc77];
}
.edge {
  @apply border-none;
}
.borderTop {
  @apply border-t-[8px];
}
.borderBottom {
  @apply border-b-[8px];
}
.borderLeft {
  @apply border-l-[8px];
}
.borderRight {
  @apply border-r-[8px];
}
.thin-borders .cell {
  @apply border-[2px];
}
.thin-borders .edge {
  @apply border-none;
}
.thin-borders .borderTop {
  @apply border-t-[4px];
}
.thin-borders .borderBottom {
  @apply border-b-[4px];
}
.thin-borders .borderLeft {
  @apply border-l-[4px];
}
.thin-borders .borderRight {
  @apply border-r-[4px];
}

.edge {
  background-size: 90% auto;
  background-image: url(../../../../shared/assets/images/trap.svg);
}
.trap.visible {
  background-size: 90% auto;
  background-image: url(../../../../shared/assets/images/trap.svg);
}
.fly.visible::before {
  background: transparent center no-repeat;
  background-size: 50% auto;
  background-image: url(../../../../shared/assets/images/fly.svg);

  content: "";
  @apply absolute inset-0;

  animation: fly-behavior 5s infinite;
}
.fly.visible.edge::before,
.fly.visible.trap::before {
  animation: shake 0.5s infinite;
}
.edge.fly,
.trap.fly {
  @apply relative;
}

/* лейблики */

.wrapper-for-label {
  @apply absolute z-[2] top-0 left-0 right-0 overflow-visible flex flex-wrap text-xs;
  @apply opacity-0;
}

.label-text {
  @apply bg-[white] rounded border-[2px]  text-my-purple font-bold p-0.5 opacity-80;
  @apply opacity-0;
}

.visible .wrapper-for-label {
  @apply opacity-100;
}
.visible .label-text {
  @apply opacity-100;
}

@keyframes fly-behavior {
  0%,
  25%,
  100% {
    transform: rotate(150deg);
  }

  30%,
  45% {
    transform: rotate(25deg);
  }

  50%,
  70% {
    transform: rotate(-20deg);
  }

  75%,
  95% {
    transform: rotate(65deg);
  }
}

@keyframes shake {
  0% {
    top: 0;
    left: 0;
  }
  10% {
    top: -2px;
    left: -2px;
  }
  20% {
    top: 2px;
    left: 2px;
  }
  30% {
    top: -1px;
    left: 1px;
  }
  40% {
    top: 1px;
    left: -1px;
  }
  50% {
    top: 0;
    left: 0;
  }
  60% {
    top: -2px;
    left: 2px;
  }
  70% {
    top: 2px;
    left: -2px;
  }
  80% {
    top: -1px;
    left: 1px;
  }
  90% {
    top: 1px;
    left: -1px;
  }
  100% {
    top: 0;
    left: 0;
  }
}
</style>
