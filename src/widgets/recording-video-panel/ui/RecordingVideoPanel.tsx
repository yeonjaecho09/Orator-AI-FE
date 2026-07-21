import { useEffect, useRef, useState } from 'react'
import { recordingVideoPanelStyles } from './RecordingVideoPanel.styles'

export function RecordingVideoPanel() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    let activeStream: MediaStream | null = null

    async function startPreview() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setErrorMessage('\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uCE74\uBA54\uB77C \uBBF8\uB9AC\uBCF4\uAE30\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.')
        return
      }

      try {
        activeStream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: 'user',
          },
        })

        if (videoRef.current) {
          videoRef.current.srcObject = activeStream
          await videoRef.current.play()
        }
      } catch {
        setErrorMessage('\uCE74\uBA54\uB77C \uAD8C\uD55C\uC744 \uD5C8\uC6A9\uD558\uBA74 \uC774 \uC601\uC5ED\uC5D0 \uC2E4\uC81C \uB179\uD654 \uD654\uBA74\uC774 \uD45C\uC2DC\uB429\uB2C8\uB2E4.')
      }
    }

    void startPreview()

    return () => {
      activeStream?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  return (
    <section css={recordingVideoPanelStyles.panel}>
      <video ref={videoRef} css={recordingVideoPanelStyles.video} autoPlay muted playsInline />
      {errorMessage ? (
        <div css={recordingVideoPanelStyles.fallback}>
          <p css={recordingVideoPanelStyles.fallbackTitle}>{'\uC2E4\uC81C \uB179\uD654 \uD654\uBA74 \uC601\uC5ED'}</p>
          <p css={recordingVideoPanelStyles.fallbackBody}>{errorMessage}</p>
        </div>
      ) : null}
    </section>
  )
}
