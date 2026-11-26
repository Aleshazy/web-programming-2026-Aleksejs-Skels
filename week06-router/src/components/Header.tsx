import { NavLink } from 'react-router';
import { useState } from 'react';

interface HeaderProps {
  userName: string;
  userInitials: string;
  course: string;
}

const navItems = [
  { label: 'Dashboard', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Deadlines', to: '/deadlines' },
];

function Header({ userName, userInitials, course }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-[14px]">
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1220px] items-center gap-7 px-5">
        <NavLink to="/" className="inline-flex items-center gap-2.5 font-extrabold tracking-tight text-ink" onClick={() => setIsMenuOpen(false)}>
          <span className="grid size-[38px] place-items-center rounded-xl bg-linear-to-br from-primary to-[#8a7dff] text-[13px] text-white shadow-[0_8px_20px_rgba(109,93,252,0.28)]">
            CF
          </span>
          <span>CampusFlow</span>
        </NavLink>
        
        <button
          className="ml-auto flex size-[42px] cursor-pointer items-center justify-center rounded-[10px] md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="block h-0.5 w-6 rounded-full bg-ink"></span>
        </button>

        <nav className={`${isMenuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-[72px] flex-col gap-2 border-b border-line bg-white p-5 md:static md:ml-[18px] md:flex md:flex-row md:gap-1.5 md:border-0 md:bg-transparent md:p-0`}>
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-[10px] px-3 py-[9px] text-sm font-semibold transition ${
                  isActive ? 'bg-[#f1f3f8] text-ink' : 'text-muted hover:bg-[#f1f3f8] hover:text-ink'
                }`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-2.5 md:flex">
          <div className="grid size-[38px] place-items-center rounded-full bg-ink text-xs font-extrabold text-white">
            {userInitials}
          </div>
          <div className="grid gap-px">
            <strong className="text-[13px]">{userName}</strong>
            <span className="text-[11px] text-muted">{course}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;