import { describe, expect, it } from "vitest";
import { ACTION_WIDTH, releaseAction, TOGGLE_DISTANCE } from "../lib/swipe";

describe("Завершення свайпу", () => {
  it("короткий рух не показує видалення", () => {
    expect(releaseAction(-ACTION_WIDTH / 2, 0)).toBe("close");
    expect(releaseAction(-ACTION_WIDTH / 2 - 1, 0)).toBe("deleteMenu");
  });
  it("швидкий рух ліворуч відкриває кнопку, зворотний закриває", () => {
    expect(releaseAction(-18, -520)).toBe("deleteMenu");
    expect(releaseAction(-78, 520)).toBe("close");
  });
  it("швидкість не замінює поріг зміни статусу", () => {
    expect(releaseAction(TOGGLE_DISTANCE - 1, 1000)).toBe("close");
    expect(releaseAction(TOGGLE_DISTANCE, 0)).toBe("toggle");
  });
});
