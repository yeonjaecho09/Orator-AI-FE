import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../../features/auth/model/AuthContext'
import { routes } from '../../../shared/routing/routes'
import { signupCardStyles } from './SignupCard.styles'

const title = '\uc2dc\uc791\ud558\uae30'
const subtitle = 'Orator AI\uc640 \ud568\uaed8 \ub2f9\uc2e0\uc758 \uc2a4\ud53c\uce58\ub97c \uc644\uc131\ud558\uc138\uc694'
const dividerText = '\ub610\ub294'
const submitLabel = '\ud68c\uc6d0\uac00\uc785 \uc644\ub8cc'
const loginText = '\uc774\ubbf8 \uacc4\uc815\uc774 \uc788\uc73c\uc2e0\uac00\uc694?'
const loginLabel = '\ub85c\uadf8\uc778'

export function SignupCard() {
  const navigate = useNavigate()
  const { signup } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!email.trim() || !password.trim()) {
      setErrorMessage('이메일과 비밀번호를 모두 입력해 주세요.')
      return
    }

    if (password.trim().length < 8) {
      setErrorMessage('비밀번호는 8자 이상 입력해 주세요.')
      return
    }

    setIsSubmitting(true)
    setErrorMessage(null)
    const result = await signup({
      email: email.trim(),
      password,
    })
    setIsSubmitting(false)

    if (!result.ok) {
      setErrorMessage(result.message)
      return
    }

    navigate(routes.main, { replace: true })
  }

  return (
    <section css={signupCardStyles.card}>
      <div css={signupCardStyles.glow} aria-hidden="true" />

      <div css={signupCardStyles.heading}>
        <h1 css={signupCardStyles.title}>{title}</h1>
        <p css={signupCardStyles.subtitle}>{subtitle}</p>
      </div>

      <div css={signupCardStyles.dividerRow}>
        <span css={signupCardStyles.divider} />
        <span css={signupCardStyles.dividerText}>{dividerText}</span>
        <span css={signupCardStyles.divider} />
      </div>

      <form css={signupCardStyles.form} onSubmit={handleSubmit}>
        <label css={signupCardStyles.field}>
          <span css={signupCardStyles.label}>이메일</span>
          <input
            css={signupCardStyles.input}
            type="email"
            placeholder="email@example.com"
            aria-label="이메일"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>

        <label css={signupCardStyles.field}>
          <span css={signupCardStyles.label}>비밀번호</span>
          <input
            css={signupCardStyles.input}
            type="password"
            placeholder="••••••••"
            aria-label="비밀번호"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>

        {errorMessage ? <p css={signupCardStyles.errorText}>{errorMessage}</p> : null}

        <button type="submit" css={signupCardStyles.submitButton} disabled={isSubmitting}>
          {submitLabel}
        </button>
      </form>

      <p css={signupCardStyles.loginRow}>
        <span css={signupCardStyles.loginText}>{loginText}</span>
        <Link css={signupCardStyles.loginLink} to={routes.login}>
          {loginLabel}
        </Link>
      </p>
    </section>
  )
}
