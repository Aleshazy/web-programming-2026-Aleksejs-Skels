interface HeaderProps {
  userName: string;
  userInitials: string;
  course: string;
}

function Header({ userName, userInitials, course }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-[14px]">
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1220px] items-center gap-7 px-5">
        <a className="inline-flex items-center gap-2.5 font-extrabold tracking-tight" href="#">
          <span className="grid size-[38px] place-items-center rounded-xl bg-linear-to-br from-primary to-[#8a7dff] text-[13px] text-white shadow-[0_8px_20px_rgba(109,93,252,0.28)]">
            CF
          </span>
          <span>CampusFlow</span>
        </a>
        <nav className="ml-[18px] flex items-center gap-1.5">
          <a className="rounded-[10px] bg-[#f1f3f8] px-3 py-[9px] text-sm font-semibold text-ink transition" href="#">
            Dashboard
          </a>
          <a className="rounded-[10px] px-3 py-[9px] text-sm font-semibold text-muted transition hover:bg-[#f1f3f8] hover:text-ink" href="#projects">
            Projects
          </a>
          <a className="rounded-[10px] px-3 py-[9px] text-sm font-semibold text-muted transition hover:bg-[#f1f3f8] hover:text-ink" href="#deadlines">
            Deadlines
          </a>
          <a className="rounded-[10px] px-3 py-[9px] text-sm font-semibold text-muted transition hover:bg-[#f1f3f8] hover:text-ink" href="#resources">
            Resources
          </a>
        </nav>
        <div className="ml-auto flex items-center gap-2.5">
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