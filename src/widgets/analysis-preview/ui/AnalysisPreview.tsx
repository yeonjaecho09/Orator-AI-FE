import sessionPreview from '../../../assets/analysis-session-preview-22a95f.png'
import { analysisPreviewStyles } from './AnalysisPreview.styles'

type AnalysisPreviewProps = {
  meta: string
  playbackUrl?: string | null
  title: string
}

export function AnalysisPreview({ meta, playbackUrl, title }: AnalysisPreviewProps) {
  return (
    <section css={analysisPreviewStyles.card}>
      {playbackUrl ? (
        <video
          css={analysisPreviewStyles.media}
          src={playbackUrl}
          controls
          playsInline
          preload="metadata"
        />
      ) : (
        <>
          <img css={analysisPreviewStyles.media} src={sessionPreview} alt="분석 결과 미리보기" />
          <div css={analysisPreviewStyles.overlay} />
          <div css={analysisPreviewStyles.centerButton}>
            <span css={analysisPreviewStyles.playIcon} />
          </div>
        </>
      )}
      <div css={analysisPreviewStyles.footer}>
        <div>
          <h2 css={analysisPreviewStyles.footerTitle}>{title}</h2>
          <p css={analysisPreviewStyles.footerMeta}>{meta}</p>
        </div>
        <span css={analysisPreviewStyles.duration}>ANALYSIS</span>
      </div>
    </section>
  )
}
