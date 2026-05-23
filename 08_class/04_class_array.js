// 以下の条件でクラスを書いてください。
//
// ・ShoppingCartクラスを作る
// ・items をプロパティに持つ（初期値は空の配列）
// ・add(item) メソッドでitemsにitemを追加する
// ・remove(item) メソッドでitemsからitemを削除する
// ・total() メソッドでitemsの合計金額を表示する
// ・show() メソッドでitemsの中身を全て表示する
//
// インスタンスを1つ作って
// add({name: "りんご", price: 100})
// add({name: "バナナ", price: 200})
// add({name: "ぶどう", price: 300})
// → show() → total() → remove("バナナ") → show()
// の順で呼び出す

class ShoppingCart{
    constructor(){
        this.items = [];
    }

    add(item){
        this.items.push(item);
    }

    remove(item){
        this.items = this.items.filter(fruit => fruit.name !== item);
    }

    total(){
        console.log(this.items.reduce((acc, fruit) => acc + fruit.price,0));
    }

    show(){
        console.log(this.items);
    }
}

const cart1 = new ShoppingCart();
cart1.add({name: "りんご", price: 100});
cart1.add({name: "バナナ", price: 200});
cart1.add({name: "ぶどう", price: 300});
cart1.show();
cart1.total();
cart1.remove("バナナ");
cart1.show();
