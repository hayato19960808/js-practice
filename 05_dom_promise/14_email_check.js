// 問題：
// 入力欄にメールアドレスを入力してボタンをクリックしたら
// Promiseでメールアドレスが有効かどうかチェックして
// id="result" に結果を表示してください。
// ・"@"と"."が両方含まれていれば "有効なメールアドレスです"
// ・どちらかが含まれていなければ "無効なメールアドレスです"
// ・空の場合は "メールアドレスを入力してください"
//
// HTML構造：
// <input id="input" type="text" />
// <button id="btn">チェック</button>
// <p id="result"></p>

const input = document.getElementById("input");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

const CORRECT_MSG = "有効なメールアドレスです";
const ERR_MSG01 = "メールアドレスを入力してください";
const ERR_MSG02 = "無効なメールアドレスです";

btn.addEventListener("click", async () => {
    if(!input.value){
        result.textContent = ERR_MSG01;
        return;
    }
    try{
        const check = await new Promise((resolve, reject) => {
            if(input.value.includes("@") && input.value.includes(".")){
                resolve(CORRECT_MSG);
            }else{
                reject(ERR_MSG02);
            }
        });
        result.textContent = check;
    }catch(err){
        result.textContent = err;
    }
    input.value = "";
});

export {};