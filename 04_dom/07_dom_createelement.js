// 問題：
// 入力欄にテキストを入力してボタンをクリックしたら
// id="list" の ul要素にli要素を追加してください。
// 入力欄が空の場合は何もしないでください。
//
// HTML構造：
// <input id="input" type="text" />
// <button id="btn">追加</button>
// <ul id="list"></ul>

const input = document.getElementById("input");
const btn = document.getElementById("btn");
const list = document.getElementById("list");

btn.addEventListener("click", () => {
    if(!input.value) return;
    const li = document.createElement("li");
    li.textContent = input.value;
    list.appendChild(li);
    input.value = "";
});