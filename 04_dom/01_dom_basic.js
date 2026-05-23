// ============================================
// DOM操作の基本
// ============================================

// 要素を取得する
// document.getElementById("id名")
// document.querySelector(".class名")

// テキストを変える
// element.textContent = "新しいテキスト"

// スタイルを変える
// element.style.color = "red"
// element.style.backgroundColor = "blue"
// element.style.display = "none"

// イベントを登録する
// element.addEventListener("イベント名", () => { ... })
// イベント名: "click" / "input" / "submit" / "change"

// 入力値を取得する
// input.value

// ============================================
// 問題: ボタンをクリックしたらテキストを変える
// ============================================

// HTML:
// <p id="message">こんにちは</p>
// <button id="btn">変える</button>

const message = document.getElementById("message");
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  message.textContent = "さようなら";
});


// ============================================
// 問題: 入力フォームに文字を入力したらリアルタイムで表示する
// ============================================

// HTML:
// <input id="input" type="text" placeholder="入力してください">
// <p id="display"></p>

const input = document.getElementById("input");
const display = document.getElementById("display");

input.addEventListener("input", () => {
  display.textContent = input.value;
});
