import { MainHeroCard } from '../../../widgets/main-hero-card'
import { MainRecentDivider } from '../../../widgets/main-recent-divider'
import { MainSidePanel } from '../../../widgets/main-side-panel'
import { MainTipsGrid } from '../../../widgets/main-tips-grid'
import { mainPageStyles } from './MainPage.styles'

export function MainPage() {
  return (
    <div css={mainPageStyles.page}>
      <main css={mainPageStyles.canvas}>
        <div css={mainPageStyles.layout}>
          <MainSidePanel />

          <section css={mainPageStyles.content}>
            <MainHeroCard />
            <MainTipsGrid />
            <MainRecentDivider />
          </section>
        </div>
      </main>
    </div>
  )
}
