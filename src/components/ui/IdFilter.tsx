import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useI18n } from '@/i18n';
import { cn, NO_AUTOFILL } from '@/lib/utils';


export const UNSIGNED_ID_PATTERN = /^\d+$/;
export const SIGNED_ID_PATTERN = /^-?\d+$/;


// edits locally and lands in the URL once typing stops (and only when it matches the expected ID pattern)
export function IdFilter({ className, label, placeholder, value, signed = false, pattern, onChange }: {
  className?: string,
  label: string,
  placeholder: string,
  value: string,
  signed?: boolean,
  pattern?: RegExp,
  onChange: (value: string | null) => void,
}) {
  const { t } = useI18n();
  const [ input, setInput ] = useState(value);
  useEffect(() => setInput(value), [value]);
  const debounced = useDebouncedValue(input.trim(), 400);
  const effectivePattern = pattern ?? ((signed) ? SIGNED_ID_PATTERN : UNSIGNED_ID_PATTERN);
  useEffect(() => {
    if (debounced !== value && (!debounced || effectivePattern.test(debounced))) {
      onChange(debounced || null);
    }
    // only when the typed value settles
  }, [debounced]);

  return (
    <label className={cn('text-sm', className)}>
      <span className='mb-1 block text-subtle'>{label}</span>
      <span className='relative block'>
        <input
          className='input pr-9 font-mono'
          inputMode={(signed || pattern) ? 'text' : 'numeric'}
          autoComplete='off'
          {...NO_AUTOFILL}
          placeholder={placeholder}
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        {(input) ? (
          <button
            type='button'
            aria-label={t('ui.clear_filter', {label: label.toLowerCase()})}
            className='absolute top-1/2 right-1.5 -translate-y-1/2 cursor-pointer rounded p-1 text-subtle hover:text-fg'
            onClick={() => {
              setInput('');
              onChange(null);
            }}
          >
            <X className='size-4'/>
          </button>
        ) : null}
      </span>
    </label>
  );
}
