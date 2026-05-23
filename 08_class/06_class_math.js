// 以下の条件でクラスを書いてください。
//
// ・ScoreManagerクラスを作る
// ・name と scores をプロパティに持つ
//   （scoresは空の配列）
// ・addScore(score) メソッドでscoresに点数を追加する
// ・highest() メソッドでMath.maxを使って最高点を表示する
// ・lowest() メソッドでMath.minを使って最低点を表示する
// ・average() メソッドで平均点を表示する
//
// インスタンスを1つ作って
// addScore(60) → addScore(90) → addScore(75) → addScore(100) → addScore(45)
// → highest() → lowest() → average()
// の順で呼び出す

class ScoreManager {
    constructor(name){
        this.name = name;
        this.scores = [];
    }

    addScore(score){
        this.scores.push(score);
    }

    highest(){
        console.log(Math.max(...this.scores));
    }

    lowest(){
        console.log(Math.min(...this.scores));
    }

    average(){
        console.log((this.scores.reduce((acc, score) => acc + score,0)) / this.scores.length);
    }
}

const scoreTanaka = new ScoreManager("田中");

scoreTanaka.addScore(60);
scoreTanaka.addScore(90);
scoreTanaka.addScore(75);
scoreTanaka.addScore(100);
scoreTanaka.addScore(45);
scoreTanaka.highest();
scoreTanaka.lowest();
scoreTanaka.average();