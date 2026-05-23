// 問題：
// 入力欄に名前を入力してボタンをクリックしたら
// id="result" の要素に "こんにちは、〇〇さん！" と表示してください。
// 入力欄が空の場合は "名前を入力してください" と表示してください。
//
// HTML構造：
// <input id="name" type="text" />
// <button id="btn">送信</button>
// <p id="result"></p>

const inputName = document.getElementById("name");
const inputBtn = document.getElementById("btn");
const inputResult = document.getElementById("result");
const ERR_MSG = "名前を入力してください";

inputBtn.addEventListener("click", () => {
    if(!inputName.value){
        inputResult.textContent = ERR_MSG;
        return;
    }

    inputResult.textContent = `こんにちは、${inputName.value} さん！`;
    inputName.value = "";
});

export {};