// ============================================
// 問題: IDでユーザーを1件取得して名前と年齢を表示してください
// ============================================

const users = [
  { id: 1, name: "颯斗", age: 29 },
  { id: 2, name: "太郎", age: 16 },
  { id: 3, name: "花子", age: 22 },
];

function findUser(id) {
  return users.find(user => user.id === id);
}

console.log(findUser(3).name); // "花子"
console.log(findUser(3).age);  // 22


// ============================================
// filterとfindの違い
// ============================================

// filter → 条件に合う要素を全部「配列」で返す
const filtered = users.filter(user => user.id === 1);
console.log(filtered);        // [{ id: 1, name: "颯斗", age: 29 }]
console.log(filtered[0].name); // "颯斗"

// find → 条件に合う最初の1件を「オブジェクト」で返す
const found = users.find(user => user.id === 1);
console.log(found);      // { id: 1, name: "颯斗", age: 29 }
console.log(found.name); // "颯斗"
