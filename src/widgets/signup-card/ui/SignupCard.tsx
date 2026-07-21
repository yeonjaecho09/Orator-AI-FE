import { Link } from 'react-router-dom'
import googleLogo from '../../../assets/google-logo.svg'
import { signupCardStyles } from './SignupCard.styles'

const title = '\uc2dc\uc791\ud558\uae30'
const subtitle = 'Orator AI\uc640 \ud568\uaed8 \ub2f9\uc2e0\uc758 \uc2a4\ud53c\uce58\ub97c \uc644\uc131\ud558\uc138\uc694'
const dividerText = '\ub610\ub294'
const submitLabel = '\ud68c\uc6d0\uac00\uc785 \uc644\ub8cc'
const loginText = '\uc774\ubbf8 \uacc4\uc815\uc774 \uc788\uc73c\uc2e0\uac00\uc694?'
const loginLabel = '\ub85c\uadf8\uc778'
const googleLabel = 'Google\ub85c \uacc4\uc18d\ud558\uae30'

const fieldItems = [
  { label: '\uc774\ub984', placeholder: '\ud64d\uae38\ub3d9', type: 'text' },
  { label: '\uc774\uba54\uc77c', placeholder: 'email@example.com', type: 'email' },
  { label: '\ube44\ubc00\ubc88\ud638', placeholder: '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022', type: 'password' },
] as const

export function SignupCard() {
  return (
    <section css={signupCardStyles.card}>
      <div css={signupCardStyles.glow} aria-hidden="true" />

      <div css={signupCardStyles.heading}>
        <h1 css={signupCardStyles.title}>{title}</h1>
        <p css={signupCardStyles.subtitle}>{subtitle}</p>
      </div>

      <button type="button" css={signupCardStyles.googleButton}>
        <img src={googleLogo} alt="" aria-hidden="true" />
        <span>{googleLabel}</span>
      </button>

      <div css={signupCardStyles.dividerRow}>
        <span css={signupCardStyles.divider} />
        <span css={signupCardStyles.dividerText}>{dividerText}</span>
        <span css={signupCardStyles.divider} />
      </div>

      <form css={signupCardStyles.form}>
        {fieldItems.map((field) => (
          <label key={field.label} css={signupCardStyles.field}>
            <span css={signupCardStyles.label}>{field.label}</span>
            <input
              css={signupCardStyles.input}
              type={field.type}
              placeholder={field.placeholder}
              aria-label={field.label}
            />
          </label>
        ))}

        <button type="submit" css={signupCardStyles.submitButton}>
          {submitLabel}
        </button>
      </form>

      <p css={signupCardStyles.loginRow}>
        <span css={signupCardStyles.loginText}>{loginText}</span>
        <Link css={signupCardStyles.loginLink} to="/login">
          {loginLabel}
        </Link>
      </p>
    </section>
  )
}
