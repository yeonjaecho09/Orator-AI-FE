import { signupPageStyles } from './SignupPage.styles'
import { SignupHeader } from '../../../widgets/signup-header'
import { SignupCard } from '../../../widgets/signup-card'

export function SignupPage() {
  return (
    <div css={signupPageStyles.page}>
      <SignupHeader />
      <main css={signupPageStyles.main}>
        <SignupCard />
      </main>
    </div>
  )
}
