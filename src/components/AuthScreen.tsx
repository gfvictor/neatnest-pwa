'use client'

import { useId, useState, type ComponentProps, type FormEvent } from 'react'
import { signIn } from '@neatnest/actions/auth'
import { ApiError } from '@neatnest/lib/api'
import { notify } from '@neatnest/lib/feedback'
import { useNavigation } from '@neatnest/lib/navigation'
import { firstIssue, loginSchema, registerSchema } from '@neatnest/lib/schemas'
import { Arrows } from './Arrows'
import { Footer } from './Footer'
import { Logo } from './Logo'

const OFFLINE = 'Não foi possível conectar ao servidor. Tente novamente.'
const TOO_MANY = 'Muitas tentativas. Aguarde um minuto e tente de novo.'

const MODES = {
  login: {
    action: 'Entrar',
    busy: 'Carregando...',
    errors: {
      400: 'Erro ao fazer login. Verifique suas credenciais.',
      401: 'Erro ao fazer login. Verifique suas credenciais.',
      429: TOO_MANY,
    },
    question: 'Não tem uma conta?',
    answer: 'Inscreva-se aqui.',
    other: '/register',
  },
  register: {
    action: 'Registrar',
    busy: 'Registrando...',
    errors: {
      400: 'Confira o e-mail e use uma senha de pelo menos 8 caracteres.',
      403: 'O cadastro está fechado no momento.',
      409: 'Este e-mail já está cadastrado.',
      429: TOO_MANY,
    },
    question: 'Já tem uma conta?',
    answer: 'Faça Login.',
    other: '/login',
  },
}

function AuthField({ label, ...input }: { label: string } & ComponentProps<'input'>) {
  const id = useId()

  return (
    <>
      <label htmlFor={id} className="text-auth-label text-left font-bold">
        {label}
      </label>
      <input
        id={id}
        className="border-auth-line bg-auth-field w-full rounded-lg border-b-2 p-3 text-base leading-[17px] font-light"
        {...input}
      />
    </>
  )
}

export function AuthScreen({ mode }: { mode: keyof typeof MODES }) {
  const { action, busy: busyLabel, errors, question, answer, other } = MODES[mode]
  const isRegister = mode === 'register'
  const { replace } = useNavigation()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const field = (key: keyof typeof form) => ({
    name: key,
    value: form[key],
    onChange: (event: { target: { value: string } }) =>
      setForm({ ...form, [key]: event.target.value }),
  })

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const result = (isRegister ? registerSchema : loginSchema).safeParse(form)
    if (!result.success) return setError(firstIssue(result.error))

    setBusy(true)
    setError('')
    try {
      await signIn(result.data)
    } catch (reason) {
      const status = reason instanceof ApiError ? reason.status : 0
      setError((errors as Record<number, string>)[status] ?? OFFLINE)
      setBusy(false)
    }
  }

  return (
    <main className="text-auth-ink relative grid min-h-svh place-items-center gap-4 px-8 pt-(--top) pb-[calc(var(--bottom)+24px)] text-center text-base leading-[1.3] tracking-[0.5px]">
      <Arrows />
      <Logo className="relative w-[min(320px,42svh)]" />
      <form noValidate onSubmit={submit} className="relative grid w-full max-w-[320px] gap-2">
        {isRegister && (
          <AuthField label="Nome" type="text" autoComplete="name" {...field('name')} />
        )}
        <AuthField
          label="E-mail"
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          {...field('email')}
        />
        <AuthField
          label="Senha"
          type="password"
          autoComplete={isRegister ? 'new-password' : 'current-password'}
          {...field('password')}
        />
        <div className="relative mt-4">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 -bottom-[5px] rounded-[12.8px] bg-(image:--brand) opacity-60"
          />
          <button
            type="submit"
            disabled={busy}
            className="bg-auth-field text-auth-label relative w-full rounded-[12.8px] px-8 py-3 text-[32px] leading-[1.3] font-medium"
          >
            {busy ? busyLabel : action}
          </button>
        </div>
        {error && (
          <p role="alert" className="text-auth-error mt-2 text-sm">
            {error}
          </p>
        )}
      </form>
      <div className="relative flex flex-col items-center text-[14.4px]">
        {!isRegister && (
          <button
            type="button"
            onClick={() => notify('A recuperação de senha ainda não existe no app.')}
            className="min-h-[30px] px-2"
          >
            Esqueceu seu Username ou Senha?
          </button>
        )}
        <button type="button" onClick={() => replace(other)} className="min-h-[30px] px-2">
          {question} <b>{answer}</b>
        </button>
      </div>
      <Footer />
    </main>
  )
}
