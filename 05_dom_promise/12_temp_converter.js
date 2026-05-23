// 気温（℃）を入力してボタンを押したら
// 空なら「❌ 気温を入力してください」
// -273.15以下なら「❌ 絶対零度以下は存在しません」
// 正しければ℃をFとKに変換して
// 「✅ 摂氏：〇〇℃ 華氏：〇〇°F ケルビン：〇〇K」と表示してください
// 計算式：
// 華氏(F) = 気温 × 1.8 + 32
// ケルビン(K) = 気温 + 273.15
// PromiseとDOM操作を組み合わせて書いてください
// 小数点は2桁まで（toFixed(2)を使ってください）

// <input id="temp" type="number" placeholder="気温（℃）を入力">
// <button id="btn">変換する</button>
// <p id="result"></p>

const inputTemp = document.getElementById("temp");
const inputBtn = document.getElementById("btn");
const inputResult = document.getElementById("result");
const ERR_MSG01 = "❌ 気温を入力してください";
const ERR_MSG02 = "❌ 絶対零度以下は存在しません";
const ABSOLUTE_ZERO = -273.15;
let fahrenheit = 0;
let kelvin = 0;

inputBtn.addEventListener("click", async () => {
    if(!inputTemp.value){
        inputResult.textContent = ERR_MSG01;
        return;
    }
    try{
        const check = await new Promise((resolve,reject) => {
            if(ABSOLUTE_ZERO < Number(inputTemp.value)){
                fahrenheit = convertFahrenheit(Number(inputTemp.value));
                kelvin = convertKelvin(Number(inputTemp.value));
                resolve(`✅ 摂氏：${inputTemp.value}℃ 華氏：${fahrenheit.toFixed(2)}°F ケルビン：${kelvin.toFixed(2)}K`);
            }else{
                reject(ERR_MSG02);

            }
        });
        inputResult.textContent = check;
    }catch(err){
        inputResult.textContent = err;
    }
    inputTemp.value = "";
});

function convertFahrenheit(temp){
    return temp * 1.8 + 32;
}

function convertKelvin(temp){
    return temp + 273.15;
}

export {};