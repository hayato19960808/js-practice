// 問題：
// 以下の商品一覧から
// priceが300のものを見つけてコンソールに表示してください。

const products = [
  { id: 1, name: "リンゴ", price: 100 },
  { id: 2, name: "バナナ", price: 200 },
  { id: 3, name: "ぶどう", price: 300 },
  { id: 4, name: "メロン", price: 500 },
];

const result = products.find(product => product.price === 300);
console.log(result);