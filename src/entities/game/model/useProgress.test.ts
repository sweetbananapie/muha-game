import { describe, it, expect, beforeEach, afterEach } from "vitest";
import useGameLogic from "./useProgress";

describe("useGameLogic", () => {
  let logic: ReturnType<typeof useGameLogic>;
  let originalLocalStorage: any = {};

  beforeEach(() => {
    // Сохраняем текущее состояние localStorage
    originalLocalStorage = { ...localStorage };

    // Очищаем LocalStorage перед каждым тестом
    localStorage.clear();

    logic = useGameLogic();
  });

  afterEach(() => {
    // Восстанавливаем состояние localStorage после каждого теста
    localStorage.clear();
    Object.keys(originalLocalStorage).forEach((key) => {
      localStorage.setItem(key, originalLocalStorage[key]);
    });
  });

  it("должен правильно инициализировать значения", () => {
    expect(logic.games.value).toBe(0);
    expect(logic.winsRecord.value).toBe(0);
    expect(logic.daysRecord.value).toBe(0);
    expect(logic.level.value).toBe(0);
    expect(logic.maxAchievedLevel.value).toBe(0);
  });

  it("должен увеличивать количество игр и побед при вызове addWin", () => {
    logic.addWin();
    expect(logic.games.value).toBe(1);
    expect(logic.winsRecord.value).toBe(1);
  });

  it("должен сбрасывать победы при вызове addLose", () => {
    logic.addWin(); // Победа
    logic.addLose(); // Поражение
    expect(logic.games.value).toBe(2);
    expect(logic.winsRecord.value).toBe(0);
  });

  it("должен правильно увеличивать уровень каждые 20 побед", () => {
    for (let i = 0; i < 20; i++) {
      logic.addWin();
    }
    expect(logic.level.value).toBe(1);
    expect(logic.winsRecord.value).toBe(20);
  });

  it("должен правильно генерировать recomendedOptions", () => {
    logic.level.value = 3;
    const options = logic.recomendedOptions.value;
    expect(options.fieldSize).toBe(7);
    expect(options.allowDiagonalMoves).toBe(true);

    logic.level.value = 7;
    const optionsLevel7 = logic.recomendedOptions.value;
    expect(optionsLevel7.fliesCount).toBe(2);
    expect(optionsLevel7.allowDiagonalMoves).toBe(false);
  });
});
