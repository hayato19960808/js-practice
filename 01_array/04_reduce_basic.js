// ============================================
// 問題: 配列の合計値をreduceで計算してください
// ============================================

const numbers = [10, 20, 30, 40, 50];

const total = numbers.reduce((acc, num) => acc + num, 0);
console.log(total); // 150


// ============================================
// 問題: 商品リストの合計金額を計算してください
// ============================================

const items = [
  { name: "りんご", price: 100 },
  { name: "バナナ", price: 200 },
  { name: "みかん", price: 150 },
];

const itemTotal = items.reduce((acc, item) => acc + item.price, 0);
console.log(itemTotal); // 450


// ============================================
// 問題: 注文リストの合計金額を計算してください（price × quantity）
// ============================================

const orders = [
  { item: "りんご", price: 100, quantity: 3 },
  { item: "バナナ", price: 200, quantity: 2 },
  { item: "みかん", price: 150, quantity: 4 },
];

const orderTotal = orders.reduce((acc, order) => acc + order.price * order.quantity, 0);
console.log(orderTotal); // 1300
