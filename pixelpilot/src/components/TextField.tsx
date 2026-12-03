interface TextFieldProps {
  id: string
  label: string
  type: 'email' | 'password' | 'text'
  value: string
  onChange: (value: string) => void
  autoComplete?: string
  error?: string
}

export function TextField({
  id,
  label,
  type,
  value,
  onChange,
  autoComplete,
  error,
}: TextFieldProps) {
  const errorId = `${id}-error`

  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className="block text-[16px] leading-[40px] tracking-[1.28px] text-label"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="block w-full border-0 border-b border-label bg-transparent pb-1 text-[16px] leading-[28px] tracking-[1.28px] text-black outline-none focus-visible:border-b-2 focus-visible:border-primary"
      />
      {error ? (
        <p id={errorId} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  )
}
