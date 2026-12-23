import { useEffect, useRef, useState } from 'react';
import { FiCheck, FiCopy } from 'react-icons/fi';
import { copyText } from '../../utils/order';

const TONE_CLASSES = {
  light:
    'border-chocolate/20 bg-white text-chocolate hover:border-tangerine hover:text-tangerine',
  dark:
    'border-cream/25 bg-white/10 text-cream hover:bg-white/20 hover:text-sunshine',
};

export function CopyButton({
  value,
  label,
  tone = 'light',
  className = '',
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  const handleCopy = async () => {
    const success = await copyText(String(value || ''));
    if (!success) return;

    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Copied' : label || `Copy ${value}`}
      title={copied ? 'Copied!' : 'Copy'}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tangerine ${
        TONE_CLASSES[tone] || TONE_CLASSES.light
      } ${className}`}
    >
      {copied ? (
        <FiCheck className="h-3.5 w-3.5 stroke-[2.5]" />
      ) : (
        <FiCopy className="h-3.5 w-3.5" />
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  );
}
