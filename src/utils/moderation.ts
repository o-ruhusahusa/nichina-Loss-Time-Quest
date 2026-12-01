// 投稿・コメント・名前などの自由入力テキストを安全にするためのチェック。
// サーバー（server.ts）とブラウザ（投稿画面）の両方で同じルールを使う。

// 不適切な言葉の一覧（ひらがな・小文字に正規化して照合する）。
// 運用しながら追加できるように、ここ1か所にまとめている。
// ※「ばか」→「ばかり」、「かす」→「うごかす」、「しね」→「シネマ」、「たいま」→「タイマー」
//   のように普通の言葉まで止めてしまう短い語は、誤判定を避けるため入れていない。
const NG_WORDS: string[] = [
  // 暴言・誹謗中傷
  'ころす', 'ころして', 'きえろ', 'うざい', 'きもい', 'きしょい', 'ぶさいく',
  'ばかやろう', 'あほんだら', 'くずやろう', 'ごみやろう', 'がいじ', 'きちがい',
  '死ね', '氏ね', '殺す', '殺して', '消えろ', '馬鹿', '阿呆', '基地外', '池沼', '不細工',
  // 性的な表現
  'せっくす', 'えっち', 'ちんこ', 'まんこ', 'おっぱい', 'あだると', 'えろどうが', 'えろ画像',
  // 犯罪・危険行為
  'まやく', '麻薬', '大麻', 'かくせいざい', '覚醒剤', '爆破', '爆弾',
  // 英語
  'fuck', 'shit', 'bitch', 'killyou', 'porn',
];

// 個人情報の書き込みを防ぐパターン（電話番号・メールアドレス・SNSへの誘導）
function containsPhoneNumber(text: string): boolean {
  const candidates = text.match(/0[\d\-−‐ー\s]{8,14}\d/g) || [];
  return candidates.some((c) => {
    const digits = c.replace(/\D/g, '');
    return digits.length === 10 || digits.length === 11;
  });
}

const PERSONAL_INFO_CHECKS: { test: (text: string) => boolean; label: string }[] = [
  { test: containsPhoneNumber, label: '電話番号' },
  { test: (t) => /[\w.+-]+@[\w-]+\.[\w.-]+/.test(t), label: 'メールアドレス' },
  { test: (t) => /(line|ライン|らいん)\s*(id|あいでぃ|アイディ)/i.test(t), label: 'LINE ID' },
];

// 全角英数→半角、カタカナ→ひらがな、大文字→小文字、空白・記号を除去して
// 「し ね」「シネ」「ｼﾈ」のような書き換えでもすり抜けにくくする。
export function normalizeForModeration(text: string): string {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60))
    .replace(/[\s　・。、,.!！?？~〜ー＿_\-*＊/／|｜()（）「」『』【】]/g, '');
}

export interface ModerationResult {
  ok: boolean;
  reason?: string;
}

export function checkText(text: string | undefined | null): ModerationResult {
  if (!text) return { ok: true };

  for (const { test, label } of PERSONAL_INFO_CHECKS) {
    if (test(text.normalize('NFKC'))) {
      return {
        ok: false,
        reason: `${label}などの個人情報は書き込めません。安全のため削除してください。`,
      };
    }
  }

  const normalized = normalizeForModeration(text);
  const hit = NG_WORDS.some((word) => normalized.includes(normalizeForModeration(word)));
  if (hit) {
    return {
      ok: false,
      reason: '不適切な言葉が含まれている可能性があります。表現を見直してください。',
    };
  }

  return { ok: true };
}

// 複数の入力欄をまとめてチェックし、最初に見つかった問題を返す
export function checkTexts(...texts: (string | undefined | null)[]): ModerationResult {
  for (const t of texts) {
    const result = checkText(t);
    if (!result.ok) return result;
  }
  return { ok: true };
}

// 何件の通報で投稿を自動的に非表示にするか
export const REPORT_HIDE_THRESHOLD = 3;

export const REPORT_REASONS = [
  '人の顔や個人情報が写っている',
  '不適切な写真・言葉',
  'お店や施設に迷惑がかかる内容',
  '危険な行為（線路への立ち入りなど）',
  'その他',
] as const;
