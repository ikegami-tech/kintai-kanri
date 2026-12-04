// 従業員の顔画像の対応表
// ・画像は assets/employees/ フォルダに置く（正方形・256×256px程度のjpg/pngがおすすめ）
// ・require() の中は「文字列そのもの」で書く必要がある（変数は使えない）
// ・ここに載っていない従業員は、これまでどおりコードで描いた顔アイコンを表示する

// ① 従業員ID で紐づける（優先）
//    例: 252: require('../assets/employees/252.jpg'),
const PHOTOS_BY_ID = {
};

// ② 名前 で紐づける（IDで見つからないときに使う。空白の有無は無視して照合）
//    ※現在はテスト用に、スクリーンショットを切り抜いた仮画像を割り当てている
const PHOTOS_BY_NAME = {
  '池上裕士': require('../assets/employees/sample1.jpg'),
  '石井秀龍': require('../assets/employees/sample2.jpg'),
  '安藤健士郎': require('../assets/employees/sample3.jpg'),
  '五十嵐由樹': require('../assets/employees/sample4.jpg'),
};

// 名前の空白（半角・全角）を取り除いて比較しやすくする
const normalizeName = (name) => String(name || '').replace(/[\s　]/g, '');

/**
 * 従業員の画像を取得する。見つからなければ null を返す。
 * @param {{ id?: number|string, name?: string }} emp
 */
export const getEmployeePhoto = (emp) => {
  if (!emp) return null;
  if (emp.id != null && PHOTOS_BY_ID[emp.id]) return PHOTOS_BY_ID[emp.id];
  const key = normalizeName(emp.name);
  return PHOTOS_BY_NAME[key] || null;
};
