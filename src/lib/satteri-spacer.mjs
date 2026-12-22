// Markdown で「全角スペースだけの行」を半行分の空きに変換する Sätteri の hast プラグイン
//   本文
//   　        ← 全角スペース1文字だけの行（前後は空行）
//   本文
// → <div class="spacer"></div>。高さは global.css の .prose > .spacer で調整

const BLANK = /^[\s　 ]+$/;

/** @type {import("satteri").HastPluginDefinition} */
export const spacerPlugin = {
  name: "spacer",
  element: {
    filter: ["p"],
    visit(node, ctx) {
      const children = node.children ?? [];
      const blank = children.length > 0 && children.every((c) => c.type === "text" && BLANK.test(c.value));
      if (!blank) return;
      ctx.replaceNode(node, {
        type: "element",
        tagName: "div",
        properties: { className: ["spacer"], ariaHidden: "true" },
        children: [],
      });
    },
  },
};
