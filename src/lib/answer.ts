// 謎解きの正誤判定と解説の暗号化
// ビルド時(Node)とブラウザの両方で同じ処理を使う。正解の平文はHTMLに出さない
//   - 解答ごとに id = SHA-256("id:{salt}:{解答}") を照合用に出力
//   - 解説HTMLは解答から導いた鍵で AES-GCM 暗号化。正解時のみ復号できる

/** 前後空白除去、全角英数→半角(NFKC)、カタカナ→ひらがな、小文字化 */
export function normalize(input: string): string {
  return input
    .normalize("NFKC")
    .trim()
    .replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60))
    .toLowerCase();
}

export type Sealed = { id: string; iv: string; ct: string };

const encoder = new TextEncoder();
const decoder = new TextDecoder();

async function sha256(text: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(text)));
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function toBase64(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function fromBase64(text: string): Uint8Array {
  return Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
}

async function answerId(salt: string, answer: string): Promise<string> {
  return toHex(await sha256(`id:${salt}:${answer}`));
}

async function answerKey(salt: string, answer: string, usage: KeyUsage): Promise<CryptoKey> {
  const raw = await sha256(`key:${salt}:${answer}`);
  return crypto.subtle.importKey("raw", raw, "AES-GCM", false, [usage]);
}

/** ビルド時: 正解ごとに解説を暗号化 */
export async function seal(salt: string, answers: string[], secret: string): Promise<Sealed[]> {
  const unique = [...new Set(answers.map(normalize))];
  return Promise.all(
    unique.map(async (answer) => {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await answerKey(salt, answer, "encrypt");
      const ct = new Uint8Array(
        await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encoder.encode(secret)),
      );
      return { id: await answerId(salt, answer), iv: toBase64(iv), ct: toBase64(ct) };
    }),
  );
}

/** ブラウザ: 正解なら解説HTML、不正解なら null */
export async function unseal(salt: string, sealed: Sealed[], input: string): Promise<string | null> {
  const answer = normalize(input);
  const id = await answerId(salt, answer);
  const hit = sealed.find((s) => s.id === id);
  if (!hit) return null;
  const key = await answerKey(salt, answer, "decrypt");
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: fromBase64(hit.iv) },
    key,
    fromBase64(hit.ct),
  );
  return decoder.decode(plain);
}
