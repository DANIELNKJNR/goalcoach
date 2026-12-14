import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Target,
  CalendarCheck,
  Bot,
  TrendingUp,
  Settings,
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/goals', label: 'Goals', icon: Target },
  { to: '/planner', label: 'Planner', icon: CalendarCheck },
  { to: '/coach', label: 'AI Coach', icon: Bot, ai: true },
  { to: '/progress', label: 'Progress', icon: TrendingUp },
  { to: '/settings', label: 'Settings', icon: Settings, footer: true },
];

const baseLink =
  'flex flex-1 flex-col items-center gap-1 rounded-md px-0.5 py-2 text-[10px] font-medium transition-colors focus-visible:outline-canvas md:flex-none md:flex-row md:gap-3 md:px-3 md:py-2.5 md:text-sm';
const activeLink = 'bg-canvas text-ink';
const inactiveLink = 'text-canvas/70 hover:bg-white/10 hover:text-canvas';

function Sidebar() {
  return (
    <aside className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-ink pb-[env(safe-area-inset-bottom)] text-canvas md:sticky md:top-0 md:flex md:h-screen md:w-60 md:shrink-0 md:flex-col md:border-t-0 md:px-4 md:py-6 md:pb-6">
      <div className="hidden items-center gap-2.5 px-3 pb-8 md:flex">
        <span className="grid size-8 place-items-center rounded-md bg-accent text-ink">
          <Target size={18} strokeWidth={2.5} aria-hidden="true" />
        </span>
        <span className="text-lg font-extrabold tracking-tight">GoalCoach</span>
      </div>

      <nav className="flex gap-1 p-2 md:flex-1 md:flex-col md:p-0">
        {navItems.map(({ to, label, icon: Icon, ai, footer }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `${baseLink} ${isActive ? activeLink : inactiveLink} ${
                footer ? 'md:mt-auto' : ''
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={20}
                  aria-hidden="true"
                  className={!isActive && ai ? 'text-ai' : ''}
                />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;