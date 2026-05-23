// ============================================
// 問題: 数値が正の数なら成功、0以下なら失敗
// ============================================

async function checkNumber(num) {
  try {
    const result = await new Promise((resolve, reject) => {
      if (num > 0) {
        resolve("✅ 有効な数値です");
      } else {
        reject("❌ 無効な数値です");
      }
    });
    console.log(result);
  } catch(err) {
    console.log(err);
  }
}

checkNumber(5);  // ✅ 有効な数値です
checkNumber(-1); // ❌ 無効な数値です


// ============================================
// 問題: 名前が空でなければ挨拶、空なら失敗
// ============================================

async function checkName(name) {
  try {
    const result = await new Promise((resolve, reject) => {
      if (name) {
        resolve("こんにちは、" + name + "さん！");
      } else {
        reject("名前を入力してください");
      }
    });
    console.log(result);
  } catch(err) {
    console.log(err);
  }
}

checkName("颯斗"); // こんにちは、颯斗さん！
checkName("");     // 名前を入力してください
