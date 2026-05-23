// 以下の条件でクラスを書いてください。
//
// ・Animalクラスを作る
// ・name と species をプロパティに持つ
// ・introduce() メソッドで
//   「私は〇〇です。種類は〇〇です。」と表示
// ・cry() メソッドで
//   「〇〇が鳴いています！」と表示
//
// インスタンスを2つ作って両方のメソッドを呼び出す

class Animal {
    constructor(name, species){
        this.name = name;
        this.species = species;
    }

    introduce(){
        console.log(`私は${this.name}です。種類は${this.species}です。`);
    }

    cry(){
        console.log(`${this.species}が鳴いています！`);
    }
}

const lion = new Animal("leo", "lion");
const bird = new Animal("tori","bird");
lion.introduce();
bird.cry();