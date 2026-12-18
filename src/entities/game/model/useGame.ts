import { TheFlyGame } from "@/shared/lib";
import type { Options, Coordinate, Fly } from "@/shared/lib/the-fly-game";
import { computed, ref } from "vue";

export default () => {
  const game = ref<TheFlyGame | null>();

  const flies = computed<Fly[]>(() => {
    return game.value?.flies || [];
  });

  const traps = computed<Coordinate[]>(() => {
    return game.value?.traps || [];
  });

  const fieldSize = computed<number>(() => {
    return game.value?.fieldSize || 0;
  });

  const startGame = (options: Options) => {
    game.value = new TheFlyGame(options);
  };

  const nextStep = () => {
    const steps = game.value?.nextStep();
    const messages = steps?.map((item) =>
      game.value?.flies.length === 1 ? item.ru! : `Муха ${item.ru!}`
    );
    messages?.forEach((item) => console.log(item));
    return messages;
  };

  return {
    game,
    fieldSize,
    flies,
    traps,

    startGame,
    nextStep,
  };
};
