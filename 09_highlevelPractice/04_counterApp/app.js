//
//Counter クラスを作る
//count をプロパティに持つ（初期値は0）
//increment() メソッドでcountを1増やしてDOMに反映
//decrement() メソッドでcountを1減らしてDOMに反映
//reset() メソッドでcountを0に戻してDOMに反映
//countが0未満にはならないようにする
//

class Counter {
    constructor(){
        this.count = 0;
    }

    increment(){
        this.count++;

    }

    decrement(){
        this.count--;

    }

    reset(){
        this.count = 0;
    }
}

const counterA = new Counter();
const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");
const resetBtn = document.getElementById("resetBtn");
const count = document.getElementById("count");


incrementBtn.addEventListener("click", () => {
    counterA.increment();
    count.textContent = counterA.count;
});

decrementBtn.addEventListener("click", () => {
    if(counterA.count > 0){
        counterA.decrement();
    }
    count.textContent = counterA.count;
});

resetBtn.addEventListener("click", () => {
    counterA.reset();
    count.textContent = counterA.count;
});

