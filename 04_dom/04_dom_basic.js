// 問題：
// ボタンをクリックしたら
// id="message" の要素に "こんにちは！" と表示してください。
//
// HTML構造：
// <button id="btn">クリック</button>
// <p id="message"></p>

const inputBtn = document.getElementById("btn");
const inputMessage = document.getElementById("message");
const HELLO = "こんにちは！";

inputBtn.addEventListener("click", () => {
    inputMessage.textContent = HELLO;
});

export {};