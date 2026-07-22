import { processSectionStyles } from './ProcessSection.styles'
import { steps } from '../model/steps'
import { PageContainer } from '../../../shared/ui/page-container'

const title = '\uc131\uc7a5\ud558\ub294 \ubaa9\uc18c\ub9ac\ub97c \uc704\ud55c 3\ub2e8\uacc4'
const description = '\ub2e8 10\ubd84\uc758 \uc5f0\uc2b5\uc73c\ub85c \ub4dc\ub77c\ub9c8\ud2f1\ud55c \ubcc0\ud654\ub97c \uacbd\ud5d8\ud558\uc138\uc694'

export function ProcessSection() {
  return (
    <section css={processSectionStyles.section}>
      <PageContainer css={processSectionStyles.container}>
        <div css={processSectionStyles.heading}>
          <h2 css={processSectionStyles.title}>{title}</h2>
          <p css={processSectionStyles.description}>{description}</p>
        </div>

        <div css={processSectionStyles.grid}>
          {steps.map((step) => (
            <article key={step.title} css={processSectionStyles.card}>
              <div css={processSectionStyles.iconBox}>
                <img src={step.icon} alt={step.iconAlt} />
              </div>
              <h3 css={processSectionStyles.cardTitle}>{step.title}</h3>
              <p css={processSectionStyles.cardDescription}>{step.description}</p>
            </article>
          ))}
        </div>
      </PageContainer>
    </section>
  )
}
