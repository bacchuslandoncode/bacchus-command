'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { logout } from '@/app/_actions/auth'

const navItems = [
  { label: 'Dashboard', href: '/'          },
  { label: 'Agents',    href: '/agents'    },
  { label: 'Tasks',     href: '/tasks'     },
  { label: 'Leads',     href: '/leads'     },
  { label: 'Approvals', href: '/approvals' },
  { label: 'Activity',  href: '/activity'  },
  { label: 'Settings',  href: '/settings'  },
]

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside
      className={[
        'fixed inset-y-0 left-0 z-40 w-56 flex flex-col',
        'bg-zinc-900 border-r border-zinc-800',
        'transition-transform duration-200 ease-in-out',
        'lg:static lg:z-auto lg:translate-x-0 lg:shrink-0',
        open ? 'translate-x-0' : '-translate-x-full',
      ].join(' ')}
    >
      <div className="px-4 py-5 border-b border-zinc-800 flex items-center justify-between">
        <span className="text-sm font-mono font-bold tracking-widest text-zinc-50 uppercase">
          Bacchus<span className="text-zinc-500">{' //'}</span> CMD
        </span>
        <button
          className="lg:hidden p-1 rounded text-zinc-500 hover:text-zinc-200 transition-colors"
          onClick={onClose}
          aria-label="Close navigation"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      </div>

      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={onClose}
              className={
                isActive
                  ? 'flex items-center px-3 py-2 rounded-md text-sm font-medium text-zinc-50 bg-zinc-800'
                  : 'flex items-center px-3 py-2 rounded-md text-sm text-zinc-400 hover:text-zinc-50 hover:bg-zinc-800 transition-colors'
              }
            >
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="px-4 py-4 border-t border-zinc-800 space-y-3">
        <form action={logout}>
          <button
            type="submit"
            className="text-xs text-zinc-500 hover:text-red-400 transition-colors font-mono"
          >
            Sign out
          </button>
        </form>
        <p className="text-xs text-zinc-700 font-mono">v0.1.0</p>
      </div>
    </aside>
  )
}
