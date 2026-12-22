// 謎解きの難易度。上限の変更はこのファイルだけで完結する
// （content.config.ts のスキーマと、一覧・問題ページの★表示の両方がここを参照）

/** 難易度の上限 */
export const MAX_DIFFICULTY = 5;

/** 難易度を ★★☆☆☆ 形式に */
export function stars(difficulty: number): string {
  return "★".repeat(difficulty) + "☆".repeat(Math.max(0, MAX_DIFFICULTY - difficulty));
}
