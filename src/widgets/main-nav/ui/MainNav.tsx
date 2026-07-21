import { Link, NavLink } from 'react-router-dom'
import { mainNavStyles } from './MainNav.styles'

const links = [
  { label: '\uba54\uc778\ud398\uc774\uc9c0', to: '/' },
  { label: '\ud788\uc2a4\ud1a0\ub9ac', to: '/history' },
] as const

const navLabel = '\uba54\uc778 \ub124\ube44\uac8c\uc774\uc158'
const ctaLabel = '\ucf54\uce6d \uc2dc\uc791\ud558\uae30'

export function MainNav() {
  return (
    <header css={mainNavStyles.root}>
      <div css={mainNavStyles.brand}>Orator AI</div>

      <nav css={mainNavStyles.links} aria-label={navLabel}>
        {links.map((link) => (
          <NavLink
            key={link.label}
            css={mainNavStyles.link}
            to={link.to}
            end={link.to === '/'}
          >
            {({ isActive }) => <span css={mainNavStyles.linkLabel(isActive)}>{link.label}</span>}
          </NavLink>
        ))}
      </nav>

      <Link css={mainNavStyles.cta} to="/signup">
        {ctaLabel}
      </Link>
    </header>
  )
}
