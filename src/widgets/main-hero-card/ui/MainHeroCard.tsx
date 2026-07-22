import { Link } from 'react-router-dom'
import { routes } from '../../../shared/routing/routes'
import { mainHeroCardStyles } from './MainHeroCard.styles'

export function MainHeroCard() {
  return (
    <section css={mainHeroCardStyles.card}>
      <div css={mainHeroCardStyles.copy}>
        <h1 css={mainHeroCardStyles.title}>{'당신의 발표 실력을\nAI와 함께 완성하세요.'}</h1>
        <p css={mainHeroCardStyles.description}>
          {'실시간 음성 분석과 시각적 피드백을 통해\n전문가 수준의 스피칭 역량을 갖출 수 있습니다.'}
        </p>
        <Link css={mainHeroCardStyles.button} to={routes.recording}>
          AI 코칭 시작
        </Link>
      </div>

      <div css={mainHeroCardStyles.visual}>
        <div css={mainHeroCardStyles.ringOuter}>
          <div css={mainHeroCardStyles.ringInner}>
            <div css={mainHeroCardStyles.ringCore}>
              <div css={mainHeroCardStyles.icon}>
                <span css={mainHeroCardStyles.iconBar(0)} />
                <span css={mainHeroCardStyles.iconBar(1)} />
                <span css={mainHeroCardStyles.iconBar(2)} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
