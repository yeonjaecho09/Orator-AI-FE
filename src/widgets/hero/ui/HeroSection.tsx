import { Link } from 'react-router-dom'
import { useAuth } from '../../../features/auth/model/AuthContext'
import heroImage from '../../../assets/landing-hero-1dac63.png'
import { routes } from '../../../shared/routing/routes'
import { PageContainer } from '../../../shared/ui/page-container'
import { heroSectionStyles } from './HeroSection.styles'

const title = '\ub2f9\uc2e0\uc758 \ubaa9\uc18c\ub9ac\ub97c\n\uc644\uc131\ud558\uc138\uc694.'
const description =
  'Orator AI\ub294 \uc815\ubc00\ud55c \ud654\ubc95 \ubd84\uc11d\uacfc \ube44\uc804 AI\ub97c \ud1b5\ud574 \ub2f9\uc2e0\uc758 \ubc1c\ud45c\n\uc2e4\ub825\uc744 \ud504\ub85c\ud398\uc154\ub110\ud55c \uc218\uc900\uc73c\ub85c \ub04c\uc5b4\uc62c\ub9bd\ub2c8\ub2e4.'
const ctaLabel = '\uc9c0\uae08 \uc2dc\uc791\ud558\uae30'
const imageAlt = 'Orator AI \uc11c\ube44\uc2a4 \ubbf8\ub9ac\ubcf4\uae30'

export function HeroSection() {
  const { isAuthenticated } = useAuth()

  return (
    <PageContainer css={heroSectionStyles.section}>
      <div css={heroSectionStyles.copy}>
        <h1 css={heroSectionStyles.title}>{title}</h1>
        <p css={heroSectionStyles.description}>{description}</p>
        <Link css={heroSectionStyles.ctaButton} to={isAuthenticated ? routes.main : routes.signup}>
          {ctaLabel}
        </Link>
      </div>

      <div css={heroSectionStyles.visualShell}>
        <img css={heroSectionStyles.visual} src={heroImage} alt={imageAlt} />
      </div>
    </PageContainer>
  )
}
