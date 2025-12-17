import { NavLink, Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    `btn btn-sm ${isActive ? "btn-primary" : "btn-ghost"} text-purple-300 hover:text-purple-200 min-w-[80px]`;

  return (
    <header 
      className="bg-gray-900 border-b border-purple-900/50 fixed w-full top-0 left-0 right-0 z-40 backdrop-blur-lg bg-gray-900/90" 
      style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden'
      }}
    >
      <div className="container mx-auto px-4 h-16">
        <div className="flex items-center justify-between h-full">
          <Link to="/study" className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-gradient-to-r from-purple-600 to-purple-700 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-purple-100" />
            </div>
            <h1 className="text-xl font-bold text-purple-100">Studio Giapponese</h1>
          </Link>

          <nav className="flex items-center gap-2">
            <NavLink to="/hiragana" className={linkClass}>
              Hiragana
            </NavLink>
            <NavLink to="/katakana" className={linkClass}>
              Katakana
            </NavLink>
            <NavLink to="/study" className={linkClass}>
              Study
            </NavLink>
            <NavLink to="/settings" className={linkClass}>
              Settings
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
};
export default Navbar;