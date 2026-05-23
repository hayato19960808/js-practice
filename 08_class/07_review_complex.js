// 以下の条件でコードを書いてください。
//
// ・Storeクラスを作る
// ・products をプロパティに持つ（初期値は空の配列）
// ・fetchProducts() メソッドで以下のURLから商品一覧を取得して
//   productsに格納する
//   URL: "https://jsonplaceholder.typicode.com/posts?userId=1"
// ・showExpensive() メソッドで
//   productsの中からidが5以上のものを絞り込んで
//   タイトルだけを配列にしてコンソールに表示する
// ・showCount() メソッドでproductsの件数を表示する
//
// インスタンスを1つ作って
// fetchProducts() → showCount() → showExpensive()
// の順で呼び出す

class Store {
    constructor(){
        this.products = [];
    }

    async fetchProducts(){
        const result = await fetch("https://jsonplaceholder.typicode.com/posts?userId=1");
        this.products = await result.json();
    }

    showExpensive(){
        console.log(this.products.filter(product => product.id >= 5).map(product => product.title));
    }

    showCount(){
        console.log(this.products.length);
    }
}

async function main(){
    const lawson = new Store();
    await lawson.fetchProducts();
    lawson.showCount();
    lawson.showExpensive();
}

main();