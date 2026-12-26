interface Props<T extends string> { label: string; options: Record<T, string>; value: T; onChange: (value: T) => void }

export function Tabs<T extends string>({ label, options, value, onChange }: Props<T>) {
  return (
    <div className="tabs" role="group" aria-label={label}>
      {(Object.keys(options) as T[]).map((key) => (
        <button key={key} type="button" aria-pressed={key === value} onClick={() => onChange(key)}>{options[key]}</button>
      ))}
    </div>
  );
}
