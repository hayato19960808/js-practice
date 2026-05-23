// 以下の条件でクラスを書いてください。
//
// ・Calculatorクラスを作る
// ・result をプロパティに持つ（初期値は0）
// ・add(num) メソッドで result に num を足す
// ・subtract(num) メソッドで result から num を引く
// ・show() メソッドで「現在の結果：〇〇」と表示
//
// インスタンスを1つ作って
// add(10) → add(5) → subtract(3) → show() の順で呼び出す

class Caluclator {
    constructor(){
        this.result = 0;
    }

    add(num){
        this.result += num;
    }

    subtract(num){
        this.result -= num;
    }

    show(){
        console.log(`現在の結果：${this.result}`);
    }
}

const cal = new Caluclator();
cal.add(10);
cal.add(5);
cal.subtract(3);
cal.show();