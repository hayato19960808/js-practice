// 名前と年齢を入力してボタンを押したら
// どちらかが空なら「❌ 全て入力してください」
// 年齢が0以下または150以上なら「❌ 正しい年齢を入力してください」
// それ以外なら「✅ 登録完了！名前：〇〇 年齢：〇〇歳」と表示してください
// PromiseとDOM操作を組み合わせて書いてください

// <input id="name" type="text" placeholder="名前を入力">
// <input id="age" type="number" placeholder="年齢を入力">
// <button id="btn">登録</button>
// <p id="result"></p>

const inputName = document.getElementById("name");
const inputAge = document.getElementById("age");
const inputBtn = document.getElementById("btn");
const inputResult = document.getElementById("result");

const CORRECT_MSG01 = "✅ 登録完了！名前：${inputName} 年齢：${inputAge}歳";
const ERR_MSG01 = "❌ 全て入力してください";
const ERR_MSG02 = "❌ 正しい年齢を入力してください";
const AGE_UNDER_LIMIT = 0;
const AGE_UPPER_LIMIT = 150; 

inputBtn.addEventListener("click", async () => {
    try{
        if(!inputName.value || !inputAge.value){
            inputResult.textContent = ERR_MSG01;
            return;
        }
        const check = await new Promise((resolve, reject) => {
            if(AGE_UNDER_LIMIT < inputAge.value && inputAge.value < AGE_UPPER_LIMIT){
                resolve(CORRECT_MSG01);
            }else{
                reject(ERR_MSG02);
            }
        });
        inputResult.textContent = check;
    }catch(err){
        inputResult.textContent = err;
    }
    inputName.value = "";
    inputAge.value = "";

});

export {};