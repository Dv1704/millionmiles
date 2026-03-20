/**
 * Utility for translating Japanese car makes and models to English.
 */

const makeMap = {
  'トヨタ': 'Toyota',
  '日産': 'Nissan',
  'ホンダ': 'Honda',
  'マツダ': 'Mazda',
  'スバル': 'Subaru',
  'スズキ': 'Suzuki',
  'ダイハツ': 'Daihatsu',
  '三菱': 'Mitsubishi',
  'レクサス': 'Lexus',
  'いすゞ': 'Isuzu',
  '光岡自動車': 'Mitsuoka',
  'メルセデス・ベンツ': 'Mercedes-Benz',
  'ＢＭＷ': 'BMW',
  'アウディ': 'Audi',
  'フォルクスワーゲン': 'Volkswagen',
  'ボルボ': 'Volvo',
  'プジョー': 'Peugeot',
  'ルノー': 'Renault',
  'フィアット': 'Fiat',
  'アルファロメオ': 'Alfa Romeo',
  'フェラーリ': 'Ferrari',
  'ランボルギーニ': 'Lamborghini',
  'ポルシェ': 'Porsche',
  'ミニ': 'Mini',
  'ジャガー': 'Jaguar',
  'ランドローバー': 'Land Rover',
  'シボレー': 'Chevrolet',
  'フォード': 'Ford',
  'ジープ': 'Jeep',
  'クライスラー': 'Chrysler',
  'キャデラック': 'Cadillac',
  'テスラ': 'Tesla'
};

const modelMap = {
  'デイズ': 'Dayz',
  'ノート': 'Note',
  'セレナ': 'Serena',
  'エクストレイル': 'X-Trail',
  'ルークス': 'Roox',
  'キャラバン': 'Caravan',
  'エルグランド': 'Elgrand',
  'プリウス': 'Prius',
  'アクア': 'Aqua',
  'ヤリス': 'Yaris',
  'カローラ': 'Corolla',
  'クラウン': 'Crown',
  'ハリアー': 'Harrier',
  'アルファード': 'Alphard',
  'ヴェルファイア': 'Vellfire',
  'フィット': 'Fit',
  'フリード': 'Freed',
  'ステップワゴン': 'Step WGN',
  'ヴェゼル': 'Vezel',
  'シビック': 'Civic',
  'オデッセイ': 'Odyssey',
  'タント': 'Tanto',
  'ムーヴ': 'Move',
  'ハイゼット': 'Hijet',
  'ミライース': 'Mira e:S',
  'スペーシア': 'Spacia',
  'ハスラー': 'Hustler',
  'ワゴンＲ': 'Wagon R',
  'アルト': 'Alto',
  'ジムニー': 'Jimny',
  // Features and terms
  'ハイウェイスター': 'Highway Star',
  'プロパイロット': 'ProPilot',
  'エディション': 'Edition',
  '雹害車': 'Hail damaged car',
  '禁煙車': 'Non-smoking car',
  '全周囲カメラ': '360 Camera',
  '衝突被害軽減システム': 'Collision mitigation system',
  'コーナーセンサー': 'Corner sensor',
  'スマートキー': 'Smart key',
  '純正14インチアルミ': 'Genuine 14-inch alloys',
  'オートハイビーム': 'Auto high beam',
  'オートライト': 'Auto light',
  'オートエアコン': 'Auto AC',
  'アランドビュ-モニタ': 'Around view monitor',
  'エマ-ジェンシ-ブレ-キ': 'Emergency brake',
  'アクティブヘッドランプ': 'Active headlights',
  'ＬＥＤヘッドライト': 'LED headlights',
  'パワーウインドウ': 'Power windows',
  'バックカメラ': 'Reverse camera',
  'ディスプレイ付自動防眩式ルームミラー': 'Auto-dimming rearview mirror with display'
};

/**
 * Translates a Japanese string to English using defined mappings.
 * Falls back to the original string if no mapping is found.
 */
function translate(text, type = 'make') {
  if (!text) return text;
  
  const map = type === 'make' ? makeMap : modelMap;
  
  // Try exact match first for makes
  if (type === 'make' && map[text]) return map[text];
  
  // For models (and fallback for makes), replace all occurrences of mapped terms
  let result = text;
  const entries = Object.entries(map).sort((a, b) => b[0].length - a[0].length); // Longest keys first to avoid partial matches
  
  for (const [jp, en] of entries) {
    if (result.includes(jp)) {
      result = result.split(jp).join(en);
    }
  }
  
  return result;
}

module.exports = {
  translate,
  makeMap,
  modelMap
};
