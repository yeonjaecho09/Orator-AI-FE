import { Link } from 'react-router-dom'
import { headerStyles } from './Header.styles'

const loginLabel = '\ub85c\uadf8\uc778'
const signupLabel = '\ud68c\uc6d0\uac00\uc785'

export function Header() {
  return (
    <div css={headerStyles.shell}>
      <header css={headerStyles.header}>
        <div css={headerStyles.container}>
          <p css={headerStyles.brand}>Orator AI</p>
          <div css={headerStyles.actions}>
            <Link css={headerStyles.loginButton} to="/login">
              {loginLabel}
            </Link>
            <Link css={headerStyles.signUpButton} to="/signup">
              {signupLabel}
            </Link>
          </div>
        </div>
      </header>
    </div>
  )
}
