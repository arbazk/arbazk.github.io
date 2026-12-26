import type { ComponentProps } from 'react';
import { vars } from '../lib/dom';

interface Props extends Omit<ComponentProps<'input'>, 'onChange' | 'value'> { min: number; max: number; value: number; onChange: (value: number) => void }

// A range input whose track is filled up to its thumb.
export function Range({ min, max, value, onChange, ...rest }: Props) {
  return (
    <input
      {...rest}
      type="range"
      min={min}
      max={max}
      value={value}
      style={vars({ '--p': `${((value - min) / (max - min)) * 100}%` })}
      onChange={(e) => onChange(e.target.valueAsNumber)}
    />
  );
}
