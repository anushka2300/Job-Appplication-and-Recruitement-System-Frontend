import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRightFromBracket, faBars, faBriefcase, faXmark } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../../hooks/useAuth';

export default function Navbar({ sidebarOpen, onMenuToggle }) {
  const { user, logout } = useAuth();
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-6">
      <div className="flex min-w-0 items-center gap-3">
        {onMenuToggle && (
          <button
            type="button"
            onClick={onMenuToggle}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={sidebarOpen}
            aria-controls="dashboard-mobile-sidebar"
          >
            <FontAwesomeIcon icon={sidebarOpen ? faXmark : faBars} />
          </button>
        )}
        <Link to="/" className="flex items-center gap-2 font-bold text-slate-900">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-600 text-white"><FontAwesomeIcon icon={faBriefcase} /></span>
          <span>RecruitHub</span>
        </Link>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold">{user?.name}</p>
          <p className="text-xs text-slate-500">{user?.role}</p>
        </div>
        <button onClick={logout} className="btn-secondary px-3" title="Logout"><FontAwesomeIcon icon={faArrowRightFromBracket} /><span className="hidden sm:inline">Logout</span></button>
      </div>
    </header>
  );
}
