import { useState } from 'react';

const MAX_CHARS = 50000;

export default function InputSection({ onSubmit, isLoading }) {
  const [text, setText] = useState('');

  const charCount = text.length;
  const isEmpty = text.trim().length === 0;

  function handleSubmit(e) {
    e.preventDefault();
    if (!isEmpty && !isLoading) {
      onSubmit(text);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="discharge-summary" className="block text-sm font-medium text-text-muted">
          Clinical Discharge Summary
        </label>
        <div className="relative">
          <textarea
            id="discharge-summary"
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
            placeholder="Paste the clinical discharge summary here…"
            rows={10}
            disabled={isLoading}
            className="w-full resize-y rounded-xl border border-border bg-surface p-4 text-sm leading-relaxed text-text placeholder:text-text-muted/50 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>
        <div className="flex items-center justify-between text-xs text-text-muted">
          <span>
            {charCount > 0 && (
              <span className={charCount > MAX_CHARS * 0.9 ? 'text-warning' : ''}>
                {charCount.toLocaleString()} / {MAX_CHARS.toLocaleString()} characters
              </span>
            )}
          </span>
        </div>
      </div>

      <button
        id="predict-button"
        type="submit"
        disabled={isEmpty || isLoading}
        className="w-full cursor-pointer rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:bg-primary"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
            Processing…
          </span>
        ) : (
          'Predict ICD Codes'
        )}
      </button>
    </form>
  );
}
