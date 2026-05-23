// ============================================
// 問題: 500円以上の商品の合計金額を計算してください
// ============================================

const products = [
  { name: "りんご", price: 100 },
  { name: "メロン", price: 800 },
  { name: "バナナ", price: 200 },
  { name: "マンゴー", price: 600 },
  { name: "みかん", price: 150 },
];

const result = products
  .filter(product => product.price >= 500)
  .reduce((acc, product) => acc + product.price, 0);

console.log(result); // 1400


// ============================================
// 問題: 価格が150円以上の商品の合計金額を計算してください
// ============================================

const result2 = products
  .filter(product => product.price >= 150)
  .reduce((acc, product) => acc + product.price, 0);

console.log(result2); // 1150
