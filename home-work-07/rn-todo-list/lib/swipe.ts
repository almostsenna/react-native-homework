export const ACTION_WIDTH = 100;
export const TOGGLE_DISTANCE = 90;

// Для зміни статусу важлива відстань. Короткий рух вправо лише закриває кнопку.
export function releaseAction(x: number, velocityX: number) {
  "worklet";
  if (x >= TOGGLE_DISTANCE) return "toggle";
  if (velocityX > 450) return "close";
  if (x < -ACTION_WIDTH / 2 || (x < 0 && velocityX < -450)) return "deleteMenu";
  return "close";
}
