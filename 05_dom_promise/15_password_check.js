// 問題：
// 入力欄にパスワードを入力してボタンをクリックしたら
// Promiseでパスワードが有効かどうかチェックして
// id="result" に結果を表示してください。
// ・8文字以上なら "有効なパスワードです"
// ・8文字未満なら "8文字以上で入力してください"
// ・空の場合は "パスワードを入力してください"
//
// HTML構造：
// <input id="input" type="text" />
// <button id="btn">チェック</button>
// <p id="result"></p>

const input = document.getElementById("input");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

const CORRECT_MSG = "有効なパスワードです";
const ERR_MSG01 = "8文字以上で入力してください";
const ERR_MSG02 = "パスワードを入力してください";
const EIGHT = 8;

btn.addEventListener("click", async () => {
    if(!input.value){
        result.textContent = ERR_MSG02;
        return;
    }
    try{
        const check = await new Promise((resolve) => {
            if(input.value.length >= EIGHT){
                resolve(CORRECT_MSG);
            }else{
                resolve(ERR_MSG01);
            }
        });
        result.textContent = check;
    }catch(err){
        result.textContent = err;
    }
    input.value = "";
});

export {};