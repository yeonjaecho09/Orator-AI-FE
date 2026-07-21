import { LoginCard } from '../../../widgets/login-card'
import { SignupHeader } from '../../../widgets/signup-header'
import { loginPageStyles } from './LoginPage.styles'

export function LoginPage() {
  return (
    <div css={loginPageStyles.page}>
      <SignupHeader />
      <main css={loginPageStyles.main}>
        <LoginCard />
      </main>
    </div>
  )
}
