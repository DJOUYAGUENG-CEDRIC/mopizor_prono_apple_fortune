'use client';

const QUESTIONS = [
  'Comment gagner à Apple of Fortune ?',
  "Comment m'inscrire ?",
];

export default function QuickReplies({ onSend, disabled }) {
  return (
    <div className="flex flex-wrap gap-2 justify-start">
      {QUESTIONS.map((question) => (
        <button
          key={question}
          type="button"
          onClick={() => onSend(question)}
          disabled={disabled}
          className="text-xs font-semibold px-3 py-2 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ background: '#ffffff', color: '#dc2626', border: '1px solid #fecaca' }}
          onMouseEnter={(e) => { if (!disabled) { e.currentTarget.style.background = '#fee2e2'; } }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#ffffff'; }}
        >
          {question}
        </button>
      ))}
    </div>
  );
}
