export type MawariWord = { japanese: string; reading: string; english: string }
export type MawariSet = { title: string; words: readonly MawariWord[] }
export type MawariCategory = { id: string; title: string; mark: string; sets: readonly MawariSet[] }

export const MAWARI_CATEGORIES: readonly MawariCategory[] = [
  {
    id: 'nouns', title: 'Nouns', mark: '物', sets: [
      { title: 'Konbini', words: [
        { japanese: '袋', reading: 'ふくろ', english: 'bag' },
        { japanese: 'お弁当', reading: 'おべんとう', english: 'boxed meal' },
        { japanese: 'レシート', reading: 'レシート', english: 'receipt' },
        { japanese: '現金', reading: 'げんきん', english: 'cash' },
        { japanese: 'お釣り', reading: 'おつり', english: 'change' },
        { japanese: '商品', reading: 'しょうひん', english: 'product' },
      ] },
      { title: 'Getting around', words: [
        { japanese: '駅', reading: 'えき', english: 'station' },
        { japanese: '改札', reading: 'かいさつ', english: 'ticket gate' },
        { japanese: '切符', reading: 'きっぷ', english: 'ticket' },
        { japanese: '電車', reading: 'でんしゃ', english: 'train' },
        { japanese: '乗り換え', reading: 'のりかえ', english: 'transfer' },
        { japanese: '出口', reading: 'でぐち', english: 'exit' },
      ] },
      { title: 'At home', words: [
        { japanese: '部屋', reading: 'へや', english: 'room' },
        { japanese: '鍵', reading: 'かぎ', english: 'key' },
        { japanese: '電気', reading: 'でんき', english: 'electricity; light' },
        { japanese: '水', reading: 'みず', english: 'water' },
        { japanese: '机', reading: 'つくえ', english: 'desk' },
        { japanese: '料理', reading: 'りょうり', english: 'cooking; dish' },
      ] },
    ],
  },
  {
    id: 'verbs', title: 'Verbs', mark: '動', sets: [
      { title: 'Everyday actions', words: [
        { japanese: '行く', reading: 'いく', english: 'to go' },
        { japanese: '来る', reading: 'くる', english: 'to come' },
        { japanese: '帰る', reading: 'かえる', english: 'to return home' },
        { japanese: '買う', reading: 'かう', english: 'to buy' },
        { japanese: '食べる', reading: 'たべる', english: 'to eat' },
        { japanese: '飲む', reading: 'のむ', english: 'to drink' },
      ] },
      { title: 'Handling things', words: [
        { japanese: '探す', reading: 'さがす', english: 'to look for' },
        { japanese: '見つける', reading: 'みつける', english: 'to find' },
        { japanese: '持つ', reading: 'もつ', english: 'to hold; carry' },
        { japanese: '開ける', reading: 'あける', english: 'to open' },
        { japanese: '閉める', reading: 'しめる', english: 'to close' },
        { japanese: '使う', reading: 'つかう', english: 'to use' },
      ] },
      { title: 'Talking', words: [
        { japanese: '聞く', reading: 'きく', english: 'to listen; ask' },
        { japanese: '話す', reading: 'はなす', english: 'to speak' },
        { japanese: '言う', reading: 'いう', english: 'to say' },
        { japanese: '答える', reading: 'こたえる', english: 'to answer' },
        { japanese: '頼む', reading: 'たのむ', english: 'to request' },
        { japanese: '確認する', reading: 'かくにんする', english: 'to check; confirm' },
      ] },
    ],
  },
  {
    id: 'important', title: 'Important words', mark: '要', sets: [
      { title: 'Time & amount', words: [
        { japanese: '今', reading: 'いま', english: 'now' },
        { japanese: '今日', reading: 'きょう', english: 'today' },
        { japanese: '明日', reading: 'あした', english: 'tomorrow' },
        { japanese: 'もう', reading: 'もう', english: 'already; more' },
        { japanese: 'まだ', reading: 'まだ', english: 'still; not yet' },
        { japanese: '少し', reading: 'すこし', english: 'a little' },
      ] },
      { title: 'Place & direction', words: [
        { japanese: 'ここ', reading: 'ここ', english: 'here' },
        { japanese: 'そこ', reading: 'そこ', english: 'there (near you)' },
        { japanese: 'あそこ', reading: 'あそこ', english: 'over there' },
        { japanese: '右', reading: 'みぎ', english: 'right' },
        { japanese: '左', reading: 'ひだり', english: 'left' },
        { japanese: '近く', reading: 'ちかく', english: 'nearby' },
      ] },
      { title: 'Connecting thoughts', words: [
        { japanese: 'でも', reading: 'でも', english: 'but' },
        { japanese: 'だから', reading: 'だから', english: 'so; therefore' },
        { japanese: 'そして', reading: 'そして', english: 'and then' },
        { japanese: 'もし', reading: 'もし', english: 'if' },
        { japanese: 'たぶん', reading: 'たぶん', english: 'probably' },
        { japanese: '本当に', reading: 'ほんとうに', english: 'really' },
      ] },
    ],
  },
]
