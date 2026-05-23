// ============================================
// 問題: 18歳以上の人の名前だけを取り出してください
// ============================================

const people = [
  { name: "颯斗", age: 29 },
  { name: "太郎", age: 15 },
  { name: "花子", age: 22 },
  { name: "次郎", age: 17 },
  { name: "恵子", age: 31 },
];

const result = people
  .filter(person => person.age >= 18)
  .map(person => person.name);

console.log(result); // ["颯斗", "花子", "恵子"]
