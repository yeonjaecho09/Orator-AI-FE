import { pageStyles } from './LandingPage.styles'
import { Header } from '../../../widgets/header'
import { HeroSection } from '../../../widgets/hero'
import { ProcessSection } from '../../../widgets/process'

export function LandingPage() {
  return (
    <div css={pageStyles.page}>
      <Header />
      <main css={pageStyles.main}>
        <HeroSection />
      </main>
      <ProcessSection />
    </div>
  )
}
