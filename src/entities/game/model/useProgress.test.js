var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import useGameLogic from "./useProgress";
describe("useGameLogic", function () {
    var logic;
    var originalLocalStorage = {};
    beforeEach(function () {
        // Сохраняем текущее состояние localStorage
        originalLocalStorage = __assign({}, localStorage);
        // Очищаем LocalStorage перед каждым тестом
        localStorage.clear();
        logic = useGameLogic();
    });
    afterEach(function () {
        // Восстанавливаем состояние localStorage после каждого теста
        localStorage.clear();
        Object.keys(originalLocalStorage).forEach(function (key) {
            localStorage.setItem(key, originalLocalStorage[key]);
        });
    });
    it("должен правильно инициализировать значения", function () {
        expect(logic.games.value).toBe(0);
        expect(logic.winsRecord.value).toBe(0);
        expect(logic.daysRecord.value).toBe(0);
        expect(logic.level.value).toBe(0);
        expect(logic.selectedLevel.value).toBe(0);
    });
    it("должен увеличивать количество игр и побед при вызове addWin", function () {
        logic.addWin();
        expect(logic.games.value).toBe(1);
        expect(logic.winsRecord.value).toBe(1);
    });
    it("должен сбрасывать победы при вызове addLose", function () {
        logic.addWin(); // Победа
        logic.addLose(); // Поражение
        expect(logic.games.value).toBe(2);
        expect(logic.winsRecord.value).toBe(0);
    });
    it("должен правильно увеличивать уровень каждые 20 побед", function () {
        for (var i = 0; i < 20; i++) {
            logic.addWin();
        }
        expect(logic.level.value).toBe(1);
        expect(logic.winsRecord.value).toBe(20);
    });
    it("должен правильно генерировать recomendedOptions", function () {
        logic.level.value = 3;
        var options = logic.recomendedOptions.value;
        expect(options.fieldSize).toBe(7);
        expect(options.allowDiagonalMoves).toBe(true);
        logic.level.value = 7;
        var optionsLevel7 = logic.recomendedOptions.value;
        expect(optionsLevel7.fliesCount).toBe(2);
        expect(optionsLevel7.allowDiagonalMoves).toBe(false);
    });
});
