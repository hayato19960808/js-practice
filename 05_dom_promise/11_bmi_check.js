// 身長（cm）と体重（kg）を入力してボタンを押したら
// どちらかが空なら「❌ 全て入力してください」
// どちらかが0以下なら「❌ 正しい値を入力してください」
// 正しければBMIを計算して
// BMI = 体重 ÷ (身長m × 身長m)
// 18.5未満なら「⚠️ 低体重 BMI：〇〇」
// 18.5以上25未満なら「✅ 標準 BMI：〇〇」
// 25以上なら「⚠️ 過体重 BMI：〇〇」と表示してください
// PromiseとDOM操作を組み合わせて書いてください

// <input id="height" type="number" placeholder="身長（cm）">
// <input id="weight" type="number" placeholder="体重（kg）">
// <button id="btn">計算する</button>
// <p id="result"></p>

const inputHeight = document.getElementById("height");
const inputWeight = document.getElementById("weight");
const inputBtn = document.getElementById("btn");
const inputResult = document.getElementById("result");

const ERR_MSG01 = "❌ 全て入力してください";
const ERR_MSG02 = "❌ 正しい値を入力してください";
const BLANK = "";
const ZERO = 0;
const BMI_UNDER_LIMIT = 18.5;
const BMI_UPPER_LIMIT = 25;
let bmi = 0;

inputBtn.addEventListener("click", async () => {
    bmi = 0;
    if(!inputHeight.value || !inputWeight.value){
        inputResult.textContent = ERR_MSG01;
        return;
    }
    try{
        const check = await new Promise((resolve, reject) => {
            if(Number(inputHeight.value) <= ZERO || Number(inputWeight.value) <= ZERO){
                reject(ERR_MSG02);
            }else{
                bmi = Number(inputWeight.value) / (Number(inputHeight.value) * Number(inputHeight.value));
                
                if(Number(bmi) < BMI_UNDER_LIMIT){
                    reject(`⚠️ 低体重 BMI：${ bmi }`);
                }else if(BMI_UNDER_LIMIT <= Number(bmi) && Number(bmi) < BMI_UPPER_LIMIT){
                    resolve(`✅ 標準 BMI：${ bmi }`);
                }else{
                    reject(`⚠️ 過体重 BMI：${ bmi }`);
                }
            }
        });
        inputResult.textContent = check;

    }catch(err){
        inputResult.textContent = err;
    }
    inputHeight.value = BLANK;
    inputWeight.value = BLANK;

});

export {};