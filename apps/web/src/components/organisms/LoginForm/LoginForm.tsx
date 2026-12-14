import { useState, type FormEvent, type MouseEventHandler } from 'react'
import { Button } from '../../atoms/Button/Button.tsx'
import { Checkbox } from '../../atoms/Checkbox/Checkbox.tsx'
import { Icon } from '../../atoms/Icon/Icon.tsx'
import { Link } from '../../atoms/Link/Link.tsx'
import { FormField } from '../../molecules/FormField/FormField.tsx'

export type LoginFormValues = {
  identifier: string
  password: string
  rememberMe: boolean
}

export type LoginFormProps = {
  onSubmit?: (values: LoginFormValues) => void | Promise<void>
  forgotPasswordHref?: string
  onForgotPasswordClick?: MouseEventHandler<HTMLAnchorElement>
  defaultRememberMe?: boolean
  isSubmitting?: boolean
}

type FieldErrors = {
  identifier?: string
  password?: string
}

export function LoginForm({
  onSubmit,
  forgotPasswordHref = '#esqueci-a-senha',
  onForgotPasswordClick,
  defaultRememberMe = false,
  isSubmitting = false,
}: LoginFormProps) {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(defaultRememberMe)
  const [errors, setErrors] = useState<FieldErrors>({})

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    const trimmedIdentifier = identifier.trim()
    const nextErrors: FieldErrors = {}

    if (!trimmedIdentifier) {
      nextErrors.identifier = 'Informe seu email ou usuário.'
    }

    if (!password) {
      nextErrors.password = 'Informe sua senha.'
    }

    if (nextErrors.identifier || nextErrors.password) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    void Promise.resolve(
      onSubmit?.({
        identifier: trimmedIdentifier,
        password,
        rememberMe,
      }),
    ).catch(() => undefined)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <FormField
        label="Email ou usuário"
        name="identifier"
        type="text"
        autoComplete="username"
        placeholder="usuario123"
        value={identifier}
        error={errors.identifier}
        onChange={(event) => {
          setIdentifier(event.target.value)
          if (errors.identifier) {
            setErrors((prev) => ({ ...prev, identifier: undefined }))
          }
        }}
      />

      <div className="flex flex-col gap-2.5">
        <FormField
          label="Senha"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="*******"
          value={password}
          error={errors.password}
          onChange={(event) => {
            setPassword(event.target.value)
            if (errors.password) {
              setErrors((prev) => ({ ...prev, password: undefined }))
            }
          }}
        />

        <div className="flex items-center justify-between gap-4">
          <Checkbox
            name="rememberMe"
            label="Lembrar-me"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
          />
          <Link
            href={forgotPasswordHref}
            variant="subtle"
            onClick={onForgotPasswordClick}
          >
            Esqueci a senha
          </Link>
        </div>
      </div>

      <Button
        type="submit"
        fullWidth
        disabled={isSubmitting}
        className="mt-3"
        trailingIcon={<Icon name="arrow-right" className="h-5 w-5" />}
      >
        Login
      </Button>
    </form>
  )
}
