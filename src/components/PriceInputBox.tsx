import React, { useRef } from 'react';

interface PriceInputBoxProps {
  id: string;
  name?: string;
  value: string;
  onChange: (nextValue: string) => void;
  placeholder?: string;
  min?: number;
  max?: number;
  step?: string;
  inputMode?: 'numeric' | 'decimal';
  enterKeyHint?: 'next' | 'done';
  size?: 'md' | 'lg';
  tone?: 'coral' | 'dark';
  hasError?: boolean;
  ariaInvalid?: boolean;
  ariaDescribedBy?: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
}

/**
 * Centered compact price input pill with an auto-sized inline grid wrapper
 * so the currency sign stays flush beside the digits with even vertical margins.
 */
export const PriceInputBox: React.FC<PriceInputBoxProps> = ({
  id,
  name,
  value,
  onChange,
  placeholder = '0',
  min = 0,
  max = 99999,
  step = '1',
  inputMode = 'decimal',
  enterKeyHint = 'done',
  size = 'lg',
  tone = 'coral',
  hasError = false,
  ariaInvalid,
  ariaDescribedBy,
  inputRef,
}) => {
  const internalRef = useRef<HTMLInputElement | null>(null);
  const activeRef = inputRef ?? internalRef;

  const isLarge = size === 'lg';
  const boxClass = isLarge
    ? 'h-11 min-w-[96px] px-3.5 rounded-xl'
    : 'h-10 min-w-[82px] px-3 rounded-xl';
  const symbolClass = isLarge ? 'text-[15px]' : 'text-[13px]';
  const textClass = isLarge ? 'text-[21px]' : 'text-[16px]';
  const colorClass = tone === 'coral' ? 'text-[#CC4730]' : 'text-[#181A1F]';
  const borderClass = hasError
    ? 'border-[#CC4730] ring-1 ring-[#CC4730]/30'
    : 'border-black/[0.1] focus-within:border-[#CC4730]';

  return (
    <div
      onClick={() => activeRef.current?.focus()}
      className={`inline-flex items-center justify-center gap-0.5 bg-[#F7F8FA] border transition cursor-text tabular-nums focus-within:bg-white ${boxClass} ${borderClass}`}
    >
      <span
        aria-hidden="true"
        className={`font-bold text-[#CC4730] leading-none select-none shrink-0 ${symbolClass}`}
      >
        ¥
      </span>
      <span className="inline-grid items-center justify-items-center min-w-[1.25ch]">
        <span
          aria-hidden="true"
          className={`invisible whitespace-pre col-start-1 row-start-1 font-bold leading-none tabular-nums px-[3px] ${textClass}`}
        >
          {value || placeholder}
        </span>
        <input
          ref={activeRef}
          id={id}
          name={name}
          type="number"
          inputMode={inputMode}
          min={min}
          max={max}
          step={step}
          enterKeyHint={enterKeyHint}
          aria-invalid={ariaInvalid}
          aria-describedby={ariaDescribedBy}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`no-spinner col-start-1 row-start-1 w-full bg-transparent text-center font-bold leading-none p-0 m-0 placeholder:text-[#8C93A0] focus:outline-none tabular-nums ${textClass} ${colorClass}`}
        />
      </span>
    </div>
  );
};
