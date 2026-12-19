// 解答済みの謎解きを閲覧者のブラウザに保存（localStorage）
// { slug: 正解した入力 } の形。再訪時はこの入力で解説を復号して表示する
const KEY = "nukoruk:solved";

export function getSolved(): Record<string, string> {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    return parsed && typeof parsed === "object" ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function markSolved(slug: string, answer: string): void {
  try {
    const solved = getSolved();
    solved[slug] = answer;
    localStorage.setItem(KEY, JSON.stringify(solved));
  } catch {
    // プライベートモードなどで保存できない場合は記録しない
  }
}
