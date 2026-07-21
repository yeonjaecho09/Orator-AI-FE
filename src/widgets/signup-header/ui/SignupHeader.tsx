import { Link } from 'react-router-dom'
import { signupHeaderStyles } from './SignupHeader.styles'

export function SignupHeader() {
  return (
    <header css={signupHeaderStyles.root}>
      <div css={signupHeaderStyles.container}>
        <Link css={signupHeaderStyles.brand} to="/">
          Orator AI
        </Link>
      </div>
    </header>
  )
}
