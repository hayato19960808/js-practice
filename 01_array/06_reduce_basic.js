// 問題：
// 数字の配列 [10, 20, 30, 40, 50] の
// 合計値をコンソールに表示してください。

const numbers = [10, 20, 30, 40, 50];

const result = numbers.reduce((acc, num) => acc + num, 0);
console.log(result);