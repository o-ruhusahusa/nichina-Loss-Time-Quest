import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface PostSafetyNoticeProps {
  agreed: boolean;
  onChange: (agreed: boolean) => void;
}

// 投稿前に必ず確認してもらう「安全に投稿するためのルール」
export const PostSafetyNotice: React.FC<PostSafetyNoticeProps> = ({ agreed, onChange }) => (
  <div className="rounded-2xl border-2 border-[#4ECDC4]/60 bg-[#F0FDFD] p-3 space-y-2">
    <div className="flex items-center gap-1.5 text-xs font-black text-[#0d9488]">
      <ShieldCheck className="w-4 h-4 shrink-0" />
      <span>投稿する前に確認しよう</span>
    </div>
    <ul className="text-[11px] font-bold text-gray-700 space-y-0.5 list-disc pl-4 leading-relaxed">
      <li>知らない人の顔や車のナンバーが写っていない</li>
      <li>お店の中は、お店の人に撮影してよいか聞いた</li>
      <li>名前・電話番号・学校名などの個人情報を書いていない</li>
      <li>線路や立入禁止の場所で撮っていない</li>
      <li>人が嫌な気持ちになる言葉を使っていない</li>
    </ul>
    <label className="flex items-center gap-2 text-xs font-black text-[#2D3436] cursor-pointer min-h-[36px]">
      <input
        type="checkbox"
        checked={agreed}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 accent-[#4ECDC4] cursor-pointer"
      />
      <span>上のルールを守って投稿します</span>
    </label>
  </div>
);
