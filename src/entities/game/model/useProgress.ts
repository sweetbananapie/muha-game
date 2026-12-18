import { useLocalStorage } from "@vueuse/core";
import dayjs from "dayjs";
import { computed } from "vue";

const LEVEL_UP_WINS = 7;
const MIN_LEVEL = 1;
const STORAGE_PREFFIX = "";

const DEFAULT_OPTIONS = {
  fieldSize: 4,
  fliesCount: 1,
  trapsCount: 0,
  allowDiagonalMoves: false,
  allowFliesCollisions: false,
  fliesSpawnStrategy: "random" as "random" | "center",
  fliesMinimumSteps: 3,
};

// Массив уровней сложности
const LEVELS_CONFIG = [
  // 4 клетки, 1 муха, минимум ходов 3, стратегия рандом, диагональные ходы запрещены
  {
    fieldSize: 4,
    fliesMinimumSteps: 3,
    fliesSpawnStrategy: "random",
    allowDiagonalMoves: false,
    trapsCount: 0,
  },

  // 4 клетки, 1 муха, минимум ходов 5, стратегия рандом, диагональные ходы разрешены
  { fieldSize: 4, fliesMinimumSteps: 5, allowDiagonalMoves: true },

  // 5 клеток, 1 муха, минимум ходов 7, стратегия рандом
  { fieldSize: 5, fliesMinimumSteps: 7 },

  // стратегия центр, 1 ловушка
  { fliesSpawnStrategy: "center", trapsCount: 1 },

  // 6 клеток, 1 муха, минимум ходов 3, 0 ловушек
  {
    fieldSize: 6,
    fliesSpawnStrategy: "random",
    fliesMinimumSteps: 3,
    trapsCount: 0,
  },

  // 1 ловушка
  { trapsCount: 1 },

  // 2 ловушки
  { trapsCount: 2 },

  // 7 клеток, 1 муха, минимум ходов 3, 0 ловушек
  { fieldSize: 7, fliesMinimumSteps: 3, trapsCount: 0 },

  // стратегия центр
  { fliesSpawnStrategy: "center" },

  // 1 ловушка
  { trapsCount: 1 },

  // 2 ловушки
  { trapsCount: 2 },

  // 8 клеток, 1 муха, минимум ходов 3, 0 ловушек
  {
    fieldSize: 8,
    fliesSpawnStrategy: "random",
    fliesMinimumSteps: 3,
    trapsCount: 0,
  },

  // 1 ловушка
  { trapsCount: 1 },

  // 2 ловушки
  { trapsCount: 2 },

  // 9 клеток, 1 муха, минимум ходов 3, 0 ловушек
  { fieldSize: 9, fliesMinimumSteps: 3, trapsCount: 0 },

  // стратегия центр
  { fliesSpawnStrategy: "center" },

  // 1 ловушка
  { trapsCount: 1 },

  // 2 ловушки
  { trapsCount: 2 },

  // 10 клеток, 1 муха, минимум ходов 3, 0 ловушек
  {
    fieldSize: 10,
    fliesSpawnStrategy: "random",
    fliesMinimumSteps: 3,
    trapsCount: 0,
  },

  // 1 ловушка
  { trapsCount: 1 },

  // 2 ловушки
  { trapsCount: 2 },

  // 10 клеток, 2 мухи, минимум ходов 3, 0 ловушек
  { fliesCount: 2, trapsCount: 0 },

  // 1 ловушка
  { trapsCount: 1 },

  // 2 ловушки
  { trapsCount: 2 },
] as const;

const MAX_LEVEL = LEVELS_CONFIG.length;

export default () => {
  const games = useLocalStorage("games", 0);
  const winsRecord = useLocalStorage("winsRecord", 0);

  const dateRegister = useLocalStorage(
    "dateStart",
    dayjs().format("YYYY-MM-DD")
  );
  const _lastPlayed = useLocalStorage(
    "lastPlayed",
    dayjs().format("YYYY-MM-DD")
  );

  // Сколько дней сыграно хотя бы одна игра
  const daysPlayed = computed(() => {
    const startDate = dayjs(dateRegister.value);
    const today = dayjs();
    const daysDifference = today.diff(startDate, "day");
    return Math.min(daysDifference + 1, games.value > 0 ? daysDifference : 0);
  });

  // Максимальный рекорд дней подряд, когда была хотя бы одна игра
  const daysRecord = useLocalStorage("daysRecord", 0);

  const level = useLocalStorage("level", 1);
  const maxAchievedLevel = useLocalStorage("maxAchievedLevel", 1);

  const recomendedOptions = computed(() => {
    const currentLevel = Math.min(level.value, MAX_LEVEL) - 1; // Ограничиваем уровень до максимального
    return LEVELS_CONFIG.slice(0, currentLevel + 1).reduce(
      (options, levelConfig) => ({
        ...options,
        ...levelConfig,
      }),
      { ...DEFAULT_OPTIONS }
    );
  });

  const syncMaxLevel = () =>
    (maxAchievedLevel.value = Math.max(level.value, maxAchievedLevel.value));

  const addWin = () => {
    games.value++;
    winsRecord.value++;
    const today = dayjs().format("YYYY-MM-DD");

    if (_lastPlayed.value !== today) {
      _lastPlayed.value = today;

      // Увеличить дни подряд, если день был записан как новый
      if (
        dayjs(_lastPlayed.value).diff(dayjs().subtract(1, "day"), "day") === 1
      ) {
        daysRecord.value++;
      } else {
        daysRecord.value = 1;
      }
    }

    // каждый n игр
    if (
      level.value < MAX_LEVEL &&
      winsRecord.value &&
      winsRecord.value % LEVEL_UP_WINS === 0
    ) {
      level.value++;
      // увеличить максимально достигнутый левел
      syncMaxLevel();

      return { isLevelUp: true };
    }

    return { isLevelUp: false };
  };

  const addLose = () => {
    games.value++;
    winsRecord.value = 0;

    const today = dayjs().format("YYYY-MM-DD");

    if (_lastPlayed.value !== today) {
      _lastPlayed.value = today;
      daysRecord.value = 1;
    }
  };

  const isMaxLevel = computed(() => level.value >= MAX_LEVEL);
  const canPlayCustomGames = computed(() => games.value > 1);

  const _lastOpenedDate = useLocalStorage(
    "lastOpenedDate",
    dayjs().format("YYYY-MM-DD")
  );

  // Сколько дней пользователь хотя бы раз заходил в игру
  const daysGameOpened = useLocalStorage("daysGameOpened", 1);

  // Функция для обновления даты последнего посещения игры
  const syncLastOpenedDate = () => {
    const currentDate = dayjs().format("YYYY-MM-DD");
    if (_lastOpenedDate.value !== currentDate) {
      _lastOpenedDate.value = currentDate; // Обновляем дату последнего посещения
      daysGameOpened.value++;
    }
  };

  const beforeUse = () => {
    syncLastOpenedDate();
    syncMaxLevel();
  };

  beforeUse();

  return {
    LEVEL_UP_WINS,
    MIN_LEVEL,
    MAX_LEVEL,
    DEFAULT_OPTIONS,

    games,
    winsRecord,
    dateRegister,
    daysPlayed,
    daysRecord,
    recomendedOptions,
    syncMaxLevel,
    addWin,
    addLose,
    level,
    maxAchievedLevel,
    isMaxLevel,
    canPlayCustomGames,

    daysGameOpened,
    // for tests
    _lastPlayed,
    _lastOpenedDate,
  };
};
