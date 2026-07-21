import { HistoryPagination } from '../../../widgets/history-pagination'
import { HistorySearch } from '../../../widgets/history-search'
import { HistoryTable } from '../../../widgets/history-table'
import { historyPageStyles } from './HistoryPage.styles'

const pageTitle = '\ucf54\uce6d \ud788\uc2a4\ud1a0\ub9ac'
const pageSubtitle =
  '\uc2a4\ud53c\ucee4\ub85c\uc11c\uc758 \ub2f9\uc2e0\uc758 \ubc1c\uc804 \uacfc\uc815\uacfc \uae30\ub85d\uc744 \uac80\ud1a0\ud558\uc138\uc694.'

const rows = [
  {
    date: '2024\ub144 10\uc6d4 24\uc77c',
    title: '\ubd84\uae30 \uc774\uc0ac\ud68c \ud504\ub808\uc820\ud14c\uc774\uc158',
    score: '92\uc810',
    tone: 'blue' as const,
  },
  {
    date: '2024\ub144 10\uc6d4 21\uc77c',
    title: '\ud0a4\ub178\ud2b8 \ub9ac\ud5c8\uc124 - DevConf',
    score: '88\uc810',
    tone: 'blue' as const,
  },
  {
    date: '2024\ub144 10\uc6d4 18\uc77c',
    title: '\uc81c\ud488 \ud53c\uce58 - \uc0ac\ub0b4\uc6a9',
    score: '76%',
    tone: 'gray' as const,
  },
  {
    date: '2024\ub144 10\uc6d4 15\uc77c',
    title: '\ud0c0\uc6b4\ud640 \uc624\ud504\ub2dd',
    score: '81\uc810',
    tone: 'blue' as const,
  },
  {
    date: '2024\ub144 10\uc6d4 12\uc77c',
    title: '\ud22c\uc790\uc790 IR \ud53c\uce6d',
    score: '95\uc810',
    tone: 'blue' as const,
  },
  {
    date: '2024\ub144 10\uc6d4 09\uc77c',
    title: '\uc2e0\uaddc \uae30\ub2a5 \ub7f0\uce6d \uc138\ubbf8\ub098',
    score: '84\uc810',
    tone: 'blue' as const,
  },
  {
    date: '2024\ub144 10\uc6d4 05\uc77c',
    title: '\ud300 \uc8fc\uac04 \ud68c\uc758 \ubcf4\uace0',
    score: '79\uc810',
    tone: 'gray' as const,
  },
  {
    date: '2024\ub144 10\uc6d4 02\uc77c',
    title: '\uace0\uac1d\uc0ac \uae30\uc220 \ubbf8\ud305',
    score: '90\uc810',
    tone: 'blue' as const,
  },
  {
    date: '2024\ub144 09\uc6d4 28\uc77c',
    title: '\ucc44\uc6a9 \uc124\uba85\ud68c \ubc1c\ud45c',
    score: '87\uc810',
    tone: 'blue' as const,
  },
  {
    date: '2024\ub144 09\uc6d4 25\uc77c',
    title: '\ub514\uc790\uc778 \uc2dc\uc2a4\ud15c \uc6cc\ud06c\uc20d',
    score: '93\uc810',
    tone: 'blue' as const,
  },
] as const

export function HistoryPage() {
  return (
    <div css={historyPageStyles.page}>
      <main css={historyPageStyles.main}>
        <section css={historyPageStyles.headerSection}>
          <div css={historyPageStyles.copy}>
            <h1 css={historyPageStyles.title}>{pageTitle}</h1>
            <p css={historyPageStyles.subtitle}>{pageSubtitle}</p>
          </div>
          <HistorySearch />
        </section>

        <section css={historyPageStyles.tableWrap}>
          <HistoryTable rows={rows} />
          <HistoryPagination />
        </section>
      </main>
    </div>
  )
}
