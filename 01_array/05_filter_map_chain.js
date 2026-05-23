// 問題：
// 数字の配列 [30, 80, 110, 45, 200, 60] から
// 50より大きい数字だけ絞り込んで
// それぞれ3倍にした配列をコンソールに表示してください。

const numbers = [30, 80, 110, 45, 200, 60];

const result = numbers.filter(num => num > 50).map(num => num * 3);
console.log(result);