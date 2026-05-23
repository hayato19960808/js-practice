// 以下の条件でクラスを書いてください。
//
// ・StudentクラスをつくるStudent
// ・name と scores をプロパティに持つ
//   （scoresは空の配列・テストの点数を入れる）
// ・addScore(score) メソッドでscoresに点数を追加する
// ・average() メソッドで平均点をコンソールに表示する
// ・highest() メソッドで最高点をコンソールに表示する
//
// インスタンスを1つ作って
// addScore(80) → addScore(90) → addScore(70) → addScore(100)
// → average() → highest()
// の順で呼び出す

class Student {
    constructor(name){
        this.name = name;
        this.scores = [];
    }

    addScore(score){
        this.scores.push(score);
    }

    average(){
        const avg = (this.scores.reduce((acc, score) => acc + score,0)) / this.scores.length;
        console.log(avg);
    }

    highest(){
        console.log(Math.max(...this.scores));
    }
}

const test1 = new Student("太郎");

test1.addScore(80);
test1.addScore(90);
test1.addScore(70);
test1.addScore(100);
test1.average();
test1.highest();