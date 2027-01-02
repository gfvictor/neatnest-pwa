import { firstIssue, itemSchema, loginSchema, registerSchema } from './schemas'

const issue = (result: ReturnType<typeof registerSchema.safeParse>) =>
  result.success ? '' : firstIssue(result.error)

describe('schemas', () => {
  it('trims what will be sent', () => {
    expect(loginSchema.parse({ email: ' ana@test.dev ', password: ' a ' })).toEqual({
      email: 'ana@test.dev',
      password: ' a ',
    })
    expect(itemSchema.parse({ name: ' Copo ', category: ' ', quantity: 2 })).toEqual({
      name: 'Copo',
      category: '',
      quantity: 2,
    })
  })

  it('explains what is wrong in the sign-up form', () => {
    const form = { name: 'Ana', email: 'ana@test.dev', password: '12345678' }
    expect(issue(registerSchema.safeParse(form))).toBe('')
    expect(issue(registerSchema.safeParse({ ...form, name: ' ' }))).toContain('nome')
    expect(issue(registerSchema.safeParse({ ...form, email: 'ana' }))).toContain('e-mail')
    expect(issue(registerSchema.safeParse({ ...form, password: '123' }))).toContain('8 caracteres')
  })
})
