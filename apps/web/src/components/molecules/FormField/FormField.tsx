import { useId } from 'react'
import { Input, type InputProps } from '../../atoms/Input/Input.tsx'
import { Label } from '../../atoms/Label/Label.tsx'

export type FormFieldProps = Omit<InputProps, 'hasError'> & {
  label: string
  error?: string
}

export function FormField({
  id,
  label,
  error,
  className = '',
  'aria-describedby': ariaDescribedBy,
  ...inputProps
}: FormFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`
  const describedBy = [ariaDescribedBy, error ? errorId : undefined]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={`flex flex-col gap-2 ${className}`.trim()}>
      <Label htmlFor={inputId}>{label}</Label>
      <Input
        id={inputId}
        hasError={Boolean(error)}
        aria-describedby={describedBy || undefined}
        {...inputProps}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}
