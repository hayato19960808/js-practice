// 問題：
// 入力欄に数字を入力してボタンをクリックしたら
// Promiseで数字が100以上かどうかチェックして
// id="result" に結果を表示してください。
// ・100以上なら "100以上です！"
// ・100未満なら "100未満です"
// ・空の場合は "数字を入力してください"
//
// HTML構造：
// <input id="input" type="text" />
// <button id="btn">チェック</button>
// <p id="result"></p>


const input = document.getElementById("input");
const btn = document.getElementById("btn");
const result = document.getElementById("result");
const CORRECT_MSG01 = "100以上です！";
const CORRECT_MSG02 = "100未満です";
const ERR_MSG01 = "数字を入力してください";
const HYAKU = 100;

btn.addEventListener("click", async () => {
    try{
        if(!input.value){
            result.textContent = ERR_MSG01;
            return;
        }
        const check = await new Promise((resolve) => {
            if(Number(input.value) >= HYAKU){
                resolve(CORRECT_MSG01);
            }else{
                resolve(CORRECT_MSG02);
            }
        });
        result.textContent = check;

    }catch(err){
        result.textContent = err;
    }
    input.value = "";
});

export {};