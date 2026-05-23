// 入力フォームに点数を入力してボタンを押したら
// 90以上なら「✅ Aランク」
// 70以上なら「✅ Bランク」
// 50以上なら「✅ Cランク」
// 50未満なら「❌ 不合格」と表示してください
// PromiseとDOM操作を組み合わせて書いてください

// <input id="input" type="number" placeholder="点数を入力">
// <button id="btn">判定</button>
// <p id="result"></p>

const input = document.getElementById("input");
const btn = document.getElementById("btn");
const result = document.getElementsById("result");

const rankA = 90;
const rankB = 70;
const rankC = 50;

btn.addEventListener("click", async () => {
    try{
        if(!input.value){
            result.textContent = "点数を入力してください。"
            return;
        }

        const check = await new Promise((resolve, reject) => {
            if(Number(input.value) >= rankA){
                resolve("✅ Aランク");
            }else if(Number(input.value) >= rankB){
                resolve("✅ Bランク");
            }else if(Number(input.value) >= rankC){
                resolve("✅ Cランク");
            }else{
                reject("❌ 不合格");
            }
        });
        result.textContent = check;
    }catch(err){
        result.textContent = err;
    }
    input.value = "";
});

