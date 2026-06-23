// ============================================================
//  ぬこるくの謎解き置き場 トップページ メインスクリプト
//  ※ 新しい謎解きは allQuizzes 配列に1件追加するだけで
//    一覧カードに自動反映されます。
// ============================================================

/* --- クイズデータ ---
   id        : 一意のID
   title     : タイトル
   description: カードに表示する短い説明
   url       : 個別ページへのパス
   thumb     : サムネイル。{ emoji } か { image: "images/xxx.png" } を指定
   difficulty: 難易度（★の数, 1〜3）
*/
const allQuizzes = [
  {
    id: "quiz1",
    title: "ひらめき小問 〜記号の謎〜",
    description: "ある法則に気づけば一瞬。やさしい入門謎です。",
    url: "quiz/quiz1.html",
    thumb: { emoji: "💡" },
    difficulty: 1,
  },
  {
    id: "quiz2",
    title: "暗号解読 〜並べ替えの先に〜",
    description: "バラバラの文字を正しく並べ替えて言葉を導き出そう。",
    url: "quiz/quiz2.html",
    thumb: { emoji: "🔐" },
    difficulty: 2,
  },
  {
    id: "quiz3",
    title: "なぞなぞ 〜食べられないパン〜",
    description: "言葉あそびの定番なぞなぞ。ひらめけば思わずニヤリ。",
    url: "quiz/quiz3.html",
    thumb: { emoji: "🍞" },
    difficulty: 1,
  },
  {
    id: "quiz4",
    title: "ひらめき小問 〜サイコロの裏側〜",
    description: "身近な道具にひそむお約束のルールに気づけるかな？",
    url: "quiz/quiz4.html",
    thumb: { emoji: "🎲" },
    difficulty: 2,
  },
];

/* --- サムネイル要素の生成 --- */
function createThumb(quiz) {
  const thumb = document.createElement("div");
  thumb.className = "quiz-card-thumb";

  if (quiz.thumb && quiz.thumb.image) {
    const img = document.createElement("img");
    img.src = quiz.thumb.image;
    img.alt = quiz.title;
    thumb.appendChild(img);
  } else {
    // 画像未指定時は絵文字プレースホルダー
    thumb.textContent = (quiz.thumb && quiz.thumb.emoji) || "🧩";
    thumb.classList.add("is-emoji");
  }
  return thumb;
}

/* --- クイズカード一覧の描画 --- */
function renderQuizList() {
  const list = document.getElementById("quiz-list");
  const emptyMsg = document.getElementById("empty-message");
  list.innerHTML = "";

  if (allQuizzes.length === 0) {
    emptyMsg.hidden = false;
    return;
  }
  emptyMsg.hidden = true;

  allQuizzes.forEach((quiz) => {
    const card = document.createElement("a");
    card.className = "quiz-card";
    card.href = quiz.url;

    // サムネイル
    card.appendChild(createThumb(quiz));

    // 本文
    const body = document.createElement("div");
    body.className = "quiz-card-body";

    const title = document.createElement("h2");
    title.className = "quiz-card-title";
    title.textContent = quiz.title;

    const desc = document.createElement("p");
    desc.className = "quiz-card-desc";
    desc.textContent = quiz.description;

    // 難易度
    const diff = document.createElement("span");
    diff.className = "quiz-card-difficulty";
    diff.textContent = "★".repeat(quiz.difficulty) + "☆".repeat(3 - quiz.difficulty);

    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(diff);
    card.appendChild(body);

    list.appendChild(card);
  });
}

/* --- 初期化 --- */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  renderQuizList();
});
