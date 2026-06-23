// ============================================================
//  謎解きページ共通エンジン
//  各 quiz/*.js は QuizEngine.init(設定) を呼ぶだけで
//  正誤判定・ヒント開閉・解説表示・Xシェア・二重解答防止が
//  動作します。
// ============================================================

const QuizEngine = (() => {
  /* カタカナ → ひらがな変換 */
  function toHiragana(str) {
    return str.replace(/[ァ-ヶ]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0x60)
    );
  }

  /* 解答文字列の正規化（前後空白除去・カタカナ→ひらがな・小文字化） */
  function normalize(str) {
    return toHiragana(str.trim()).toLowerCase();
  }

  /* Xツイート用のインテントURLを生成 */
  function buildTweetUrl(text, url) {
    const params = new URLSearchParams();
    if (text) params.set("text", text);
    if (url) params.set("url", url);
    return "https://twitter.com/intent/tweet?" + params.toString();
  }

  /*
    init 設定:
      answers     : 正解（文字列 または 文字列配列）
      hint        : ヒント文（「ヒントを見る」ボタンで開閉。任意）
      explanation : 解説テキスト（任意・HTML可。正解時に表示）
      share       : クリア時のXツイート設定（任意）
                    { text: "〇〇をクリアした！", url: "（任意）謎へのURL" }
                    url 省略時はこのページのURLを使用
  */
  function init({ answers, hint, explanation, share }) {
    const correctList = (Array.isArray(answers) ? answers : [answers]).map(normalize);

    const input = document.getElementById("answer-input");
    const button = document.getElementById("answer-button");
    const result = document.getElementById("result-message");
    const explainArea = document.getElementById("explanation-area");
    const shareButton = document.getElementById("share-button");

    /* --- ヒントの開閉 --- */
    const hintButton = document.getElementById("hint-button");
    const hintArea = document.getElementById("hint-area");
    if (hintButton && hintArea) {
      if (hint) hintArea.textContent = hint;
      hintButton.addEventListener("click", () => {
        const willOpen = hintArea.hidden;
        hintArea.hidden = !willOpen;
        hintButton.textContent = willOpen ? "ヒントを閉じる" : "ヒントを見る";
      });
    }

    /* --- 正誤判定 --- */
    function judge() {
      // 二重解答防止（無効化済みなら何もしない）
      if (input.disabled) return;

      const userAnswer = normalize(input.value);
      if (userAnswer === "") {
        result.style.display = "block";
        result.className = "result-message is-incorrect";
        result.textContent = "解答を入力してください。";
        return;
      }

      const isCorrect = correctList.includes(userAnswer);

      result.style.display = "block";
      result.className = "result-message " + (isCorrect ? "is-correct" : "is-incorrect");
      result.textContent = isCorrect ? "正解！" : "不正解...";

      if (isCorrect) {
        // 解説を表示
        if (explanation) {
          explainArea.innerHTML = explanation;
          explainArea.style.display = "block";
        }

        // Xシェアボタンを表示
        if (shareButton && share) {
          const url = share.url || location.href;
          shareButton.href = buildTweetUrl(share.text, url);
          shareButton.hidden = false;
        }

        // 二重解答防止
        input.disabled = true;
        button.disabled = true;
      }
    }

    button.addEventListener("click", judge);

    // Enterキーでも解答できるように
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        judge();
      }
    });
  }

  return { init, toHiragana, normalize };
})();
