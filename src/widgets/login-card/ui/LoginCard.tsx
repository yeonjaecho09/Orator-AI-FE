import { Link } from 'react-router-dom'
import { loginCardStyles } from './LoginCard.styles'

const title = '\ud658\uc601\ud569\ub2c8\ub2e4'
const subtitle = 'AI \ud504\ub808\uc820\ud14c\uc774\uc158 \ucf54\uce6d, Orator AI\uc785\ub2c8\ub2e4'
const emailLabel = '\uc774\uba54\uc77c \uc8fc\uc18c'
const passwordLabel = '\ube44\ubc00\ubc88\ud638'
const forgotPasswordLabel = '\ube44\ubc00\ubc88\ud638\ub97c \uc78a\uc73c\uc168\ub098\uc694?'
const passwordPlaceholder = '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022'
const rememberMeLabel = '\ub85c\uadf8\uc778 \uc0c1\ud0dc \uc720\uc9c0'
const submitLabel = '\ub85c\uadf8\uc778'
const dividerLabel = '\ub610\ub294'
const footerText = '\uacc4\uc815\uc774 \uc5c6\uc73c\uc2e0\uac00\uc694?'
const signupLabel = '\ud68c\uc6d0\uac00\uc785'

export function LoginCard() {
  return (
    <section css={loginCardStyles.card}>
      <div css={loginCardStyles.intro}>
        <div css={loginCardStyles.titleWrap}>
          <h1 css={loginCardStyles.title}>{title}</h1>
        </div>
        <p css={loginCardStyles.subtitle}>{subtitle}</p>
      </div>

      <form css={loginCardStyles.form}>
        <label css={loginCardStyles.field}>
          <span css={loginCardStyles.fieldLabel}>{emailLabel}</span>
          <input
            css={loginCardStyles.input}
            type="email"
            placeholder="example@orator.ai"
            aria-label={emailLabel}
          />
        </label>

        <div css={loginCardStyles.field}>
          <div css={loginCardStyles.passwordHeader}>
            <span css={loginCardStyles.fieldLabel}>{passwordLabel}</span>
            <Link css={loginCardStyles.forgotLink} to="/login">
              {forgotPasswordLabel}
            </Link>
          </div>
          <input
            css={loginCardStyles.input}
            type="password"
            placeholder={passwordPlaceholder}
            aria-label={passwordLabel}
          />
        </div>

        <label css={loginCardStyles.rememberRow}>
          <input css={loginCardStyles.checkbox} type="checkbox" />
          <span css={loginCardStyles.rememberText}>{rememberMeLabel}</span>
        </label>

        <button type="submit" css={loginCardStyles.submitButton}>
          {submitLabel}
        </button>
      </form>

      <div css={loginCardStyles.dividerSection}>
        <div css={loginCardStyles.dividerLine} />
        <div css={loginCardStyles.dividerBackground}>
          <span css={loginCardStyles.dividerText}>{dividerLabel}</span>
        </div>
      </div>

      <p css={loginCardStyles.footerRow}>
        <span css={loginCardStyles.footerText}>{footerText}</span>
        <Link css={loginCardStyles.footerLink} to="/signup">
          {signupLabel}
        </Link>
      </p>
    </section>
  )
}
