import sessionPreview from '../../../assets/analysis-session-preview-22a95f.png'
import { analysisPreviewStyles } from './AnalysisPreview.styles'

export function AnalysisPreview() {
  return (
    <section css={analysisPreviewStyles.card}>
      <img css={analysisPreviewStyles.image} src={sessionPreview} alt="프레젠테이션 복기 미리보기" />
      <div css={analysisPreviewStyles.overlay} />
      <div css={analysisPreviewStyles.centerButton}>
        <span css={analysisPreviewStyles.playIcon} />
      </div>
      <div css={analysisPreviewStyles.footer}>
        <div>
          <h2 css={analysisPreviewStyles.footerTitle}>{'\uD504\uB808\uC820\uD14C\uC774\uC158 \uBCF5\uAE30'}</h2>
          <p css={analysisPreviewStyles.footerMeta}>{'2024\uB144 5\uC6D4 24\uC77C \u2022 12:45 \uBD84\uC11D \uC644\uB8CC'}</p>
        </div>
        <span css={analysisPreviewStyles.duration}>{'08:42'}</span>
      </div>
    </section>
  )
}
