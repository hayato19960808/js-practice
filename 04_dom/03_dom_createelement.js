// ============================================
// createElementの基本
// ============================================

// ① 要素を作る    → document.createElement("タグ名")
// ② テキスト設定  → 要素.textContent = "テキスト"
// ③ 追加する      → 親要素.appendChild(子要素)
// ④ 削除する      → 親要素.removeChild(子要素)

// ============================================
// 問題: ボタンをクリックしたら入力した文字をリストに追加する
// 各アイテムに削除ボタンをつける
// ============================================

// HTML:
// <input id="input" type="text" placeholder="アイテムを入力">
// <button id="btn">追加</button>
// <ul id="list"></ul>

const input = document.getElementById("input");
const btn = document.getElementById("btn");
const list = document.getElementById("list");

btn.addEventListener("click", () => {
  if (!input.value) return;

  const li = document.createElement("li");
  li.textContent = input.value;

  const button = document.createElement("button");
  button.textContent = "削除";
  button.addEventListener("click", () => {
    list.removeChild(li);
  });

  li.appendChild(button);
  list.appendChild(li);

  input.value = "";
});
