import { historySearchStyles } from './HistorySearch.styles'

const placeholder = '\uc138\uc158 \uac80\uc0c9...'

type HistorySearchProps = {
  onChange: (value: string) => void
  value: string
}

export function HistorySearch({ onChange, value }: HistorySearchProps) {
  return (
    <label css={historySearchStyles.root}>
      <span css={historySearchStyles.icon} aria-hidden="true" />
      <input
        css={historySearchStyles.input}
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}
