import * as z from 'zod/mini'

const email = z.string().check(z.trim(), z.email('Confira o e-mail.'))

export const loginSchema = z.object({
  email,
  password: z.string().check(z.minLength(1, 'Preencha a senha.')),
})

export const registerSchema = z.object({
  name: z.string().check(z.trim(), z.minLength(1, 'Preencha o seu nome.')),
  email,
  password: z.string().check(z.minLength(8, 'A senha precisa ter pelo menos 8 caracteres.')),
})

export const nameSchema = z.string().check(z.trim(), z.minLength(1, 'Dê um nome.'))

export const itemSchema = z.object({
  name: nameSchema,
  category: z.string().check(z.trim()),
  quantity: z.number(),
})

export type ItemForm = z.infer<typeof itemSchema>

export const firstIssue = (error: z.core.$ZodError) => error.issues[0].message
