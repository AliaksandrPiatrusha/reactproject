import { formatEventDate, checkAvailability } from "../eventUtils";

describe("Unit-тесты: Утилиты EventManager (Вариант 16)", () => {
  describe("Функция formatEventDate", () => {
    test("корректно форматирует валидную дату", () => {
      expect(formatEventDate("2026-05-15")).toContain("15 мая 2026");
    });

    test("возвращает сообщение об ошибке для некорректной даты", () => {
      expect(formatEventDate("not-a-date")).toBe("Ошибка даты");
    });

    test("обрабатывает случай, когда дата не передана (null/undefined)", () => {
      expect(formatEventDate(null)).toBe("Дата не указана");
      expect(formatEventDate(undefined)).toBe("Дата не указана");
      expect(formatEventDate("")).toBe("Дата не указана");
    });
  });

  describe("Функция checkAvailability", () => {
    test("возвращает true, если количество билетов больше 0", () => {
      expect(checkAvailability(10)).toBe(true);
    });

    test("возвращает false, если билетов 0 или меньше", () => {
      expect(checkAvailability(0)).toBe(false);
      expect(checkAvailability(-1)).toBe(false);
    });
  });
});
