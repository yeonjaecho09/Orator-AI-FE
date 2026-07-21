import { historySearchStyles } from './HistorySearch.styles'

const placeholder = '\uc138\uc158 \uac80\uc0c9...'

export function HistorySearch() {
  return (
    <label css={historySearchStyles.root}>
      <span css={historySearchStyles.icon} aria-hidden="true" />
      <input css={historySearchStyles.input} type="search" placeholder={placeholder} />
    </label>
  )
}
