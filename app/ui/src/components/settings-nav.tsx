import { Link, useRouterState } from '@tanstack/react-router'
import { cn } from '@/lib/cn'
import { useFluent } from '@/lib/i18n/context'

function navClass(active: boolean): string {
  return cn(
    'rounded-sm px-2.5 py-2 text-start font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    // The current section in soft Pine, like the picked tab and the checked menu option.
    active
      ? 'bg-primary-soft font-semibold text-primary-soft-foreground'
      : 'text-muted-foreground hover:bg-accent hover:text-foreground',
  )
}

export function SettingsNav() {
  const { t } = useFluent()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const links = [
    { to: '/settings', label: t('settings-nav-general'), active: pathname === '/settings' },
    { to: '/settings/storage', label: t('storage-title'), active: pathname === '/settings/storage' },
    { to: '/settings/about', label: t('about-title'), active: pathname === '/settings/about' },
  ] as const

  return (
    <nav aria-label={t('settings-nav-label')} className="flex flex-col gap-0.5">
      {links.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          activeOptions={{ exact: true }}
          aria-current={link.active ? 'page' : undefined}
          className={navClass(link.active)}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}
