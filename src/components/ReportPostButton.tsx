import React, { useState } from 'react';
import { Flag, X } from 'lucide-react';
import { REPORT_REASONS } from '../utils/moderation';

interface ReportPostButtonProps {
  onReport: (reason: string) => void;
  // 'icon' はカード右上の小さいボタン、'text' は詳細画面用の文字付きボタン
  variant?: 'icon' | 'text';
}

// 他の人の投稿を通報するボタン。押すと理由を選ぶメニューが開く。
export const ReportPostButton: React.FC<ReportPostButtonProps> = ({
  onReport,
  variant = 'icon',
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {variant === 'icon' ? (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="min-w-[32px] min-h-[32px] rounded-full text-gray-400 hover:text-orange-600 hover:bg-orange-50 flex items-center justify-center cursor-pointer"
          title="この投稿を通報"
          aria-label="この投稿を通報"
          aria-expanded={open}
        >
          <Flag className="w-3.5 h-3.5" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="text-xs font-bold text-gray-500 hover:text-orange-600 hover:underline flex items-center gap-1 cursor-pointer"
          aria-expanded={open}
        >
          <Flag className="w-3.5 h-3.5" />
          <span>不適切な投稿を通報する</span>
        </button>
      )}

      {open && (
        // 投稿カードや詳細画面の枠で切れないよう、画面中央に小さなダイアログとして表示する
        <div
          className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
        <div
          className="w-full max-w-xs bg-white border-2 border-orange-200 rounded-2xl shadow-xl p-3 space-y-1.5"
          role="dialog"
          aria-label="通報する理由を選ぶ"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-black text-orange-700">通報する理由を選んでください</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-6 h-6 rounded-full text-gray-400 hover:bg-gray-100 flex items-center justify-center cursor-pointer"
              aria-label="閉じる"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          {REPORT_REASONS.map((reason) => (
            <button
              key={reason}
              type="button"
              role="menuitem"
              onClick={() => {
                onReport(reason);
                setOpen(false);
              }}
              className="w-full text-left text-xs font-bold text-gray-700 px-2.5 py-2 rounded-xl bg-orange-50/60 hover:bg-orange-100 cursor-pointer"
            >
              {reason}
            </button>
          ))}
          <p className="text-[10px] text-gray-500 leading-snug pt-0.5">
            通報した投稿はあなたの画面から消えます。複数の人から通報されると全員に非表示になり、管理者が確認します。
          </p>
        </div>
        </div>
      )}
    </div>
  );
};
