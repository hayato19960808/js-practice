// 問題：
// 以下の商品一覧から
// priceが200以上の商品だけ絞り込んで
// その合計金額をコンソールに表示してください。

const products = [
  { id: 1, name: "リンゴ", price: 100 },
  { id: 2, name: "バナナ", price: 200 },
  { id: 3, name: "ぶどう", price: 300 },
  { id: 4, name: "メロン", price: 500 },
];

const result = products.filter(product => product.price >= 200).reduce((acc, product) => acc + product.price, 0);
console.log(result);