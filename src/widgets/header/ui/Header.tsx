import { Link } from 'react-router-dom'
import { useAuth } from '../../../features/auth/model/AuthContext'
import { routes } from '../../../shared/routing/routes'
import { headerStyles } from './Header.styles'

const loginLabel = '\ub85c\uadf8\uc778'
const signupLabel = '\ud68c\uc6d0\uac00\uc785'
const logoutLabel = '\ub85c\uadf8\uc544\uc6c3'

export function Header() {
  const { isAuthenticated, logout } = useAuth()

  return (
    <div css={headerStyles.shell}>
      <header css={headerStyles.header}>
        <div css={headerStyles.container}>
          <Link css={headerStyles.brand} to={isAuthenticated ? routes.main : routes.landing}>
            Orator AI
          </Link>
          <div css={headerStyles.actions}>
            {isAuthenticated ? (
              <button type="button" css={headerStyles.loginButton} onClick={() => void logout()}>
                {logoutLabel}
              </button>
            ) : (
              <>
                <Link css={headerStyles.loginButton} to={routes.login}>
                  {loginLabel}
                </Link>
                <Link css={headerStyles.signUpButton} to={routes.signup}>
                  {signupLabel}
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
    </div>
  )
}
