// Dati per katakana e hiragana organizzati in colonne
// Ogni colonna è un array di caratteri

export const hiraganaColumns = [
  {
    name: 'Vocali',
    characters: [
      { character: 'あ', romaji: 'a' },
      { character: 'い', romaji: 'i' },
      { character: 'う', romaji: 'u' },
      { character: 'え', romaji: 'e' },
      { character: 'お', romaji: 'o' },
    ]
  },
  {
    name: 'K',
    characters: [
      { character: 'か', romaji: 'ka' },
      { character: 'き', romaji: 'ki' },
      { character: 'く', romaji: 'ku' },
      { character: 'け', romaji: 'ke' },
      { character: 'こ', romaji: 'ko' },
    ]
  },
  {
    name: 'G',
    characters: [
      { character: 'が', romaji: 'ga' },
      { character: 'ぎ', romaji: 'gi' },
      { character: 'ぐ', romaji: 'gu' },
      { character: 'げ', romaji: 'ge' },
      { character: 'ご', romaji: 'go' },
    ]
  },
  {
    name: 'S',
    characters: [
      { character: 'さ', romaji: 'sa' },
      { character: 'し', romaji: 'shi' },
      { character: 'す', romaji: 'su' },
      { character: 'せ', romaji: 'se' },
      { character: 'そ', romaji: 'so' },
    ]
  },
  {
    name: 'Z',
    characters: [
      { character: 'ざ', romaji: 'za' },
      { character: 'じ', romaji: 'ji' },
      { character: 'ず', romaji: 'zu' },
      { character: 'ぜ', romaji: 'ze' },
      { character: 'ぞ', romaji: 'zo' },
    ]
  },
  {
    name: 'T',
    characters: [
      { character: 'た', romaji: 'ta' },
      { character: 'ち', romaji: 'chi' },
      { character: 'つ', romaji: 'tsu' },
      { character: 'て', romaji: 'te' },
      { character: 'と', romaji: 'to' },
    ]
  },
  {
    name: 'D',
    characters: [
      { character: 'だ', romaji: 'da' },
      { character: 'ぢ', romaji: 'ji' },
      { character: 'づ', romaji: 'zu' },
      { character: 'で', romaji: 'de' },
      { character: 'ど', romaji: 'do' },
    ]
  },
  {
    name: 'N',
    characters: [
      { character: 'な', romaji: 'na' },
      { character: 'に', romaji: 'ni' },
      { character: 'ぬ', romaji: 'nu' },
      { character: 'ね', romaji: 'ne' },
      { character: 'の', romaji: 'no' },
    ]
  },
  {
    name: 'H',
    characters: [
      { character: 'は', romaji: 'ha' },
      { character: 'ひ', romaji: 'hi' },
      { character: 'ふ', romaji: 'fu' },
      { character: 'へ', romaji: 'he' },
      { character: 'ほ', romaji: 'ho' },
    ]
  },
  {
    name: 'B',
    characters: [
      { character: 'ば', romaji: 'ba' },
      { character: 'び', romaji: 'bi' },
      { character: 'ぶ', romaji: 'bu' },
      { character: 'べ', romaji: 'be' },
      { character: 'ぼ', romaji: 'bo' },
    ]
  },
  {
    name: 'P',
    characters: [
      { character: 'ぱ', romaji: 'pa' },
      { character: 'ぴ', romaji: 'pi' },
      { character: 'ぷ', romaji: 'pu' },
      { character: 'ぺ', romaji: 'pe' },
      { character: 'ぽ', romaji: 'po' },
    ]
  },
  {
    name: 'M',
    characters: [
      { character: 'ま', romaji: 'ma' },
      { character: 'み', romaji: 'mi' },
      { character: 'む', romaji: 'mu' },
      { character: 'め', romaji: 'me' },
      { character: 'も', romaji: 'mo' },
    ]
  },
  {
    name: 'Y',
    characters: [
      { character: 'や', romaji: 'ya' },
      { character: 'ゆ', romaji: 'yu' },
      { character: 'よ', romaji: 'yo' },
    ]
  },
  {
    name: 'R',
    characters: [
      { character: 'ら', romaji: 'ra' },
      { character: 'り', romaji: 'ri' },
      { character: 'る', romaji: 'ru' },
      { character: 'れ', romaji: 're' },
      { character: 'ろ', romaji: 'ro' },
    ]
  },
  {
    name: 'W',
    characters: [
      { character: 'わ', romaji: 'wa' },
      { character: 'を', romaji: 'wo' },
    ]
  },
  {
    name: 'N',
    characters: [
      { character: 'ん', romaji: 'n' },
    ]
  },
  {
    name: 'KY',
    characters: [
      { character: 'きゃ', romaji: 'kya' },
      { character: 'きゅ', romaji: 'kyu' },
      { character: 'きょ', romaji: 'kyo' },
    ]
  },
  {
    name: 'GY',
    characters: [
      { character: 'ぎゃ', romaji: 'gya' },
      { character: 'ぎゅ', romaji: 'gyu' },
      { character: 'ぎょ', romaji: 'gyo' },
    ]
  },
  {
    name: 'SH',
    characters: [
      { character: 'しゃ', romaji: 'sha' },
      { character: 'しゅ', romaji: 'shu' },
      { character: 'しょ', romaji: 'sho' },
    ]
  },
  {
    name: 'J',
    characters: [
      { character: 'じゃ', romaji: 'ja' },
      { character: 'じゅ', romaji: 'ju' },
      { character: 'じょ', romaji: 'jo' },
    ]
  },
  {
    name: 'CH',
    characters: [
      { character: 'ちゃ', romaji: 'cha' },
      { character: 'ちゅ', romaji: 'chu' },
      { character: 'ちょ', romaji: 'cho' },
    ]
  },
  {
    name: 'NY',
    characters: [
      { character: 'にゃ', romaji: 'nya' },
      { character: 'にゅ', romaji: 'nyu' },
      { character: 'にょ', romaji: 'nyo' },
    ]
  },
  {
    name: 'HY',
    characters: [
      { character: 'ひゃ', romaji: 'hya' },
      { character: 'ひゅ', romaji: 'hyu' },
      { character: 'ひょ', romaji: 'hyo' },
    ]
  },
  {
    name: 'BY',
    characters: [
      { character: 'びゃ', romaji: 'bya' },
      { character: 'びゅ', romaji: 'byu' },
      { character: 'びょ', romaji: 'byo' },
    ]
  },
  {
    name: 'PY',
    characters: [
      { character: 'ぴゃ', romaji: 'pya' },
      { character: 'ぴゅ', romaji: 'pyu' },
      { character: 'ぴょ', romaji: 'pyo' },
    ]
  },
  {
    name: 'MY',
    characters: [
      { character: 'みゃ', romaji: 'mya' },
      { character: 'みゅ', romaji: 'myu' },
      { character: 'みょ', romaji: 'myo' },
    ]
  },
  {
    name: 'RY',
    characters: [
      { character: 'りゃ', romaji: 'rya' },
      { character: 'りゅ', romaji: 'ryu' },
      { character: 'りょ', romaji: 'ryo' },
    ]
  },
];

export const katakanaColumns = [
  {
    name: 'Vocali',
    characters: [
      { character: 'ア', romaji: 'a' },
      { character: 'イ', romaji: 'i' },
      { character: 'ウ', romaji: 'u' },
      { character: 'エ', romaji: 'e' },
      { character: 'オ', romaji: 'o' },
    ]
  },
  {
    name: 'K',
    characters: [
      { character: 'カ', romaji: 'ka' },
      { character: 'キ', romaji: 'ki' },
      { character: 'ク', romaji: 'ku' },
      { character: 'ケ', romaji: 'ke' },
      { character: 'コ', romaji: 'ko' },
    ]
  },
  {
    name: 'G',
    characters: [
      { character: 'ガ', romaji: 'ga' },
      { character: 'ギ', romaji: 'gi' },
      { character: 'グ', romaji: 'gu' },
      { character: 'ゲ', romaji: 'ge' },
      { character: 'ゴ', romaji: 'go' },
    ]
  },
  {
    name: 'S',
    characters: [
      { character: 'サ', romaji: 'sa' },
      { character: 'シ', romaji: 'shi' },
      { character: 'ス', romaji: 'su' },
      { character: 'セ', romaji: 'se' },
      { character: 'ソ', romaji: 'so' },
    ]
  },
  {
    name: 'Z',
    characters: [
      { character: 'ザ', romaji: 'za' },
      { character: 'ジ', romaji: 'ji' },
      { character: 'ズ', romaji: 'zu' },
      { character: 'ゼ', romaji: 'ze' },
      { character: 'ゾ', romaji: 'zo' },
    ]
  },
  {
    name: 'T',
    characters: [
      { character: 'タ', romaji: 'ta' },
      { character: 'チ', romaji: 'chi' },
      { character: 'ツ', romaji: 'tsu' },
      { character: 'テ', romaji: 'te' },
      { character: 'ト', romaji: 'to' },
    ]
  },
  {
    name: 'D',
    characters: [
      { character: 'ダ', romaji: 'da' },
      { character: 'ヂ', romaji: 'ji' },
      { character: 'ヅ', romaji: 'zu' },
      { character: 'デ', romaji: 'de' },
      { character: 'ド', romaji: 'do' },
    ]
  },
  {
    name: 'N',
    characters: [
      { character: 'ナ', romaji: 'na' },
      { character: 'ニ', romaji: 'ni' },
      { character: 'ヌ', romaji: 'nu' },
      { character: 'ネ', romaji: 'ne' },
      { character: 'ノ', romaji: 'no' },
    ]
  },
  {
    name: 'H',
    characters: [
      { character: 'ハ', romaji: 'ha' },
      { character: 'ヒ', romaji: 'hi' },
      { character: 'フ', romaji: 'fu' },
      { character: 'ヘ', romaji: 'he' },
      { character: 'ホ', romaji: 'ho' },
    ]
  },
  {
    name: 'B',
    characters: [
      { character: 'バ', romaji: 'ba' },
      { character: 'ビ', romaji: 'bi' },
      { character: 'ブ', romaji: 'bu' },
      { character: 'ベ', romaji: 'be' },
      { character: 'ボ', romaji: 'bo' },
    ]
  },
  {
    name: 'P',
    characters: [
      { character: 'パ', romaji: 'pa' },
      { character: 'ピ', romaji: 'pi' },
      { character: 'プ', romaji: 'pu' },
      { character: 'ペ', romaji: 'pe' },
      { character: 'ポ', romaji: 'po' },
    ]
  },
  {
    name: 'M',
    characters: [
      { character: 'マ', romaji: 'ma' },
      { character: 'ミ', romaji: 'mi' },
      { character: 'ム', romaji: 'mu' },
      { character: 'メ', romaji: 'me' },
      { character: 'モ', romaji: 'mo' },
    ]
  },
  {
    name: 'Y',
    characters: [
      { character: 'ヤ', romaji: 'ya' },
      { character: 'ユ', romaji: 'yu' },
      { character: 'ヨ', romaji: 'yo' },
    ]
  },
  {
    name: 'R',
    characters: [
      { character: 'ラ', romaji: 'ra' },
      { character: 'リ', romaji: 'ri' },
      { character: 'ル', romaji: 'ru' },
      { character: 'レ', romaji: 're' },
      { character: 'ロ', romaji: 'ro' },
    ]
  },
  {
    name: 'W',
    characters: [
      { character: 'ワ', romaji: 'wa' },
      { character: 'ヲ', romaji: 'wo' },
    ]
  },
  {
    name: 'N',
    characters: [
      { character: 'ン', romaji: 'n' },
    ]
  },
  {
    name: 'KY',
    characters: [
      { character: 'キャ', romaji: 'kya' },
      { character: 'キュ', romaji: 'kyu' },
      { character: 'キョ', romaji: 'kyo' },
    ]
  },
  {
    name: 'GY',
    characters: [
      { character: 'ギャ', romaji: 'gya' },
      { character: 'ギュ', romaji: 'gyu' },
      { character: 'ギョ', romaji: 'gyo' },
    ]
  },
  {
    name: 'SH',
    characters: [
      { character: 'シャ', romaji: 'sha' },
      { character: 'シュ', romaji: 'shu' },
      { character: 'ショ', romaji: 'sho' },
    ]
  },
  {
    name: 'J',
    characters: [
      { character: 'ジャ', romaji: 'ja' },
      { character: 'ジュ', romaji: 'ju' },
      { character: 'ジョ', romaji: 'jo' },
    ]
  },
  {
    name: 'CH',
    characters: [
      { character: 'チャ', romaji: 'cha' },
      { character: 'チュ', romaji: 'chu' },
      { character: 'チョ', romaji: 'cho' },
    ]
  },
  {
    name: 'NY',
    characters: [
      { character: 'ニャ', romaji: 'nya' },
      { character: 'ニュ', romaji: 'nyu' },
      { character: 'ニョ', romaji: 'nyo' },
    ]
  },
  {
    name: 'HY',
    characters: [
      { character: 'ヒャ', romaji: 'hya' },
      { character: 'ヒュ', romaji: 'hyu' },
      { character: 'ヒョ', romaji: 'hyo' },
    ]
  },
  {
    name: 'BY',
    characters: [
      { character: 'ビャ', romaji: 'bya' },
      { character: 'ビュ', romaji: 'byu' },
      { character: 'ビョ', romaji: 'byo' },
    ]
  },
  {
    name: 'PY',
    characters: [
      { character: 'ピャ', romaji: 'pya' },
      { character: 'ピュ', romaji: 'pyu' },
      { character: 'ピョ', romaji: 'pyo' },
    ]
  },
  {
    name: 'MY',
    characters: [
      { character: 'ミャ', romaji: 'mya' },
      { character: 'ミュ', romaji: 'myu' },
      { character: 'ミョ', romaji: 'myo' },
    ]
  },
  {
    name: 'RY',
    characters: [
      { character: 'リャ', romaji: 'rya' },
      { character: 'リュ', romaji: 'ryu' },
      { character: 'リョ', romaji: 'ryo' },
    ]
  },
];

// Array flat per compatibilità con il codice esistente
export const hiragana = hiraganaColumns.flatMap(col => col.characters);
export const katakana = katakanaColumns.flatMap(col => col.characters);
