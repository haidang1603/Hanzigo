import React, { useMemo, useState } from 'react';
import {
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  Download,
  Copy,
  Check,
  MessageSquare,
} from 'lucide-react';
import {
  AI_FEEDBACK_MODE_LABELS,
  AI_FEEDBACK_REASON_LABELS,
  filterAiTutorFeedback,
  formatFeedbackAsFewShotTemplate,
  formatVietnamDateTime,
  redactPiiText,
  sanitizeAiFeedbackForExport,
  summarizeAiTutorFeedback,
} from './adminHelpers';

export default function AdminAiFeedbackSection({
  isAdmin = false,
  items = [],
  isLoading = false,
  hasMore = false,
  onRefresh,
  onLoadMore,
}) {
  const [ratingFilter, setRatingFilter] = useState('all');
  const [reasonFilter, setReasonFilter] = useState('all');
  const [modeFilter, setModeFilter] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  const summary = useMemo(() => summarizeAiTutorFeedback(items), [items]);
  const filteredItems = useMemo(
    () =>
      filterAiTutorFeedback(items, {
        ratingFilter,
        reasonFilter,
        modeFilter,
      }),
    [items, ratingFilter, reasonFilter, modeFilter]
  );

  if (!isAdmin) return null;

  const handleCopyFewShot = (item) => {
    try {
      const template = formatFeedbackAsFewShotTemplate(item);
      navigator.clipboard?.writeText(JSON.stringify(template, null, 2));
      setCopiedId(item.id || template.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {}
  };

  const handleExportFilteredJson = () => {
    try {
      const cleanRows = sanitizeAiFeedbackForExport(filteredItems);
      const blob = new Blob([JSON.stringify(cleanRows, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'hanzigo-ai-feedback-filtered.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {}
  };

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] shadow-sm space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MessageSquare size={18} className="text-[#E85D3F]" />
          <h3 className="text-base font-black text-[#243447] dark:text-white">
            Phản hồi & Tinh chỉnh Lão Sư AI
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportFilteredJson}
            disabled={filteredItems.length === 0}
            className="min-h-11 px-3.5 py-2 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#243447] dark:text-white hover:border-[#E85D3F] flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
          >
            <Download size={14} />
            <span>Xuất JSON (đã lọc)</span>
          </button>
          <button
            type="button"
            onClick={() => onRefresh?.()}
            disabled={isLoading}
            className="min-h-11 px-3.5 py-2 rounded-xl bg-[#FAF8F5] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#243447] dark:text-white hover:border-[#E85D3F] flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
            <span>Làm mới</span>
          </button>
        </div>
      </div>

      {/* 1. Hàng chỉ số nhanh (4 ô gọn) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-[#FAF8F5] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F]">
          <div className="text-[11px] font-bold text-[#748092] dark:text-[#94A3B8]">
            Tổng phản hồi
          </div>
          <div className="text-xl font-black text-[#243447] dark:text-white mt-0.5">
            {summary.total}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40">
          <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
            Tỷ lệ hài lòng
          </div>
          <div className="text-xl font-black text-emerald-700 dark:text-emerald-300 mt-0.5">
            {summary.satisfactionRate}% ({summary.helpfulCount})
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40">
          <div className="text-[11px] font-bold text-rose-700 dark:text-rose-300">
            Cần sửa (👎)
          </div>
          <div className="text-xl font-black text-rose-700 dark:text-rose-300 mt-0.5">
            {summary.needsFixCount}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40">
          <div className="text-[11px] font-bold text-amber-800 dark:text-amber-300">
            Lỗi báo nhiều nhất
          </div>
          <div className="text-sm font-black text-amber-800 dark:text-amber-200 mt-1 truncate">
            {summary.topReasonLabel}
            {summary.topReasonCount > 0 ? ` (${summary.topReasonCount})` : ''}
          </div>
        </div>
      </div>

      {/* 2. Thanh lọc gọn (Mobile-friendly, min-h-11) */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: 'all', label: 'Tất cả' },
          { id: 'needs_fix', label: '👎 Cần sửa' },
          { id: 'helpful', label: '👍 Hữu ích' },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setRatingFilter(btn.id)}
            className={`min-h-11 px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              ratingFilter === btn.id
                ? btn.id === 'needs_fix'
                  ? 'bg-rose-600 border-rose-600 text-white'
                  : 'bg-[#E85D3F] border-[#E85D3F] text-white'
                : 'bg-[#FAF8F5] dark:bg-[#131B24] border-[#F1E5D8] dark:border-[#2B3A4F] text-[#243447] dark:text-white'
            }`}
          >
            {btn.label}
          </button>
        ))}

        <select
          value={reasonFilter}
          onChange={(e) => setReasonFilter(e.target.value)}
          aria-label="Lọc theo lý do phản hồi"
          className="min-h-11 px-3 py-2 rounded-xl text-xs font-bold bg-[#FAF8F5] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-[#243447] dark:text-white"
        >
          <option value="all">Mọi lý do</option>
          {Object.entries(AI_FEEDBACK_REASON_LABELS).map(([code, label]) => (
            <option key={code} value={code}>
              {label}
            </option>
          ))}
        </select>

        <select
          value={modeFilter}
          onChange={(e) => setModeFilter(e.target.value)}
          aria-label="Lọc theo chế độ gia sư"
          className="min-h-11 px-3 py-2 rounded-xl text-xs font-bold bg-[#FAF8F5] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] text-[#243447] dark:text-white"
        >
          <option value="all">Mọi chế độ</option>
          {Object.entries(AI_FEEDBACK_MODE_LABELS).map(([mode, label]) => (
            <option key={mode} value={mode}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {/* 3. Danh sách phản hồi chi tiết (Zero XSS — thuần React text) */}
      {isLoading && items.length === 0 ? (
        <div className="py-10 text-center text-xs font-semibold text-[#748092] dark:text-[#94A3B8]">
          Đang tải phản hồi chất lượng Lão Sư AI...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="py-10 text-center space-y-1.5 bg-[#FAF8F5] dark:bg-[#131B24] rounded-2xl border border-[#F1E5D8] dark:border-[#2B3A4F]">
          <p className="text-sm font-extrabold text-[#243447] dark:text-white">
            Chưa có phản hồi phù hợp
          </p>
          <p className="text-xs text-[#748092] dark:text-[#94A3B8]">
            Khi học viên bấm 👍 hoặc 👎 trong chat Lão Sư AI, dữ liệu đã lọc PII sẽ hiển thị tại đây.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((item, idx) => {
            const isPositive = Number(item.rating) === 1;
            const reasonLabel = AI_FEEDBACK_REASON_LABELS[item.reason_code] || item.reason_code;
            const modeLabel = AI_FEEDBACK_MODE_LABELS[item.tutor_mode] || item.tutor_mode;
            const itemKey = item.id || `fb-${idx}`;

            return (
              <div
                key={itemKey}
                className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                        isPositive
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                      }`}
                    >
                      {isPositive ? <ThumbsUp size={11} /> : <ThumbsDown size={11} />}
                      <span>{reasonLabel}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] text-[11px] font-bold text-[#243447] dark:text-white">
                      {modeLabel} · {item.hsk_level || 'HSK 1'}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#748092] dark:text-[#94A3B8]">
                    {formatVietnamDateTime(item.created_at)}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="text-[#243447] dark:text-slate-200 break-words">
                    <span className="font-extrabold text-[#E85D3F]">Học viên hỏi: </span>
                    {redactPiiText(item.sanitized_prompt_snippet || '—')}
                  </div>
                  <div className="text-[#748092] dark:text-[#94A3B8] break-words">
                    <span className="font-extrabold text-[#243447] dark:text-white">Lão Sư AI đáp: </span>
                    {redactPiiText(item.sanitized_reply_snippet || '—')}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleCopyFewShot(item)}
                    className="min-h-11 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F] text-xs font-bold text-[#243447] dark:text-white flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === itemKey ? (
                      <>
                        <Check size={13} className="text-emerald-600" />
                        <span>Đã sao chép mẫu</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy mẫu Few-Shot</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}

          {hasMore && (
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => onLoadMore?.()}
                disabled={isLoading}
                className="min-h-11 px-5 py-2 rounded-xl bg-[#FAF8F5] dark:bg-[#131B24] border border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F] text-xs font-bold text-[#243447] dark:text-white cursor-pointer disabled:opacity-50"
              >
                {isLoading ? 'Đang tải...' : 'Tải thêm'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
