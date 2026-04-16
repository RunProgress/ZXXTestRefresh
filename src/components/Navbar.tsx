import { Link, useNavigate, useEffect } from "react-router-dom";
import { Home, Book, Brain, Users, User, LogIn, LogOut } from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "@/store/authStore";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout, checkAuth } = useAuthStore();

  useEffect(() => {
    // 检查用户认证状态
    checkAuth();
  }, [checkAuth]);

  const handleLogout = async () => {
    await logout();
    navigate("/auth/login");
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <Brain className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-800">LinguaLearn</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink href="/" icon={<Home size={20} />} label="首页" />
            <NavLink href="/courses" icon={<Book size={20} />} label="课程" />
            <NavLink href="/community" icon={<Users size={20} />} label="社区" />
            {user ? (
              <>
                <NavLink href="/profile" icon={<User size={20} />} label={user.name} />
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <LogOut size={20} />
                  <span>登出</span>
                </button>
              </>
            ) : (
              <NavLink href="/auth/login" icon={<LogIn size={20} />} label="登录" />
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-3 pb-4">
            <MobileNavLink href="/" icon={<Home size={18} />} label="首页" />
            <MobileNavLink href="/courses" icon={<Book size={18} />} label="课程" />
            <MobileNavLink href="/community" icon={<Users size={18} />} label="社区" />
            {user ? (
              <>
                <MobileNavLink href="/profile" icon={<User size={18} />} label={user.name} />
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 w-full px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
                >
                  <LogOut size={18} />
                  <span>登出</span>
                </button>
              </>
            ) : (
              <MobileNavLink href="/auth/login" icon={<LogIn size={18} />} label="登录" />
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

const NavLink = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => {
  return (
    <Link
      to={href}
      className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors"
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
};

const MobileNavLink = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => {
  return (
    <Link
      to={href}
      className="flex items-center space-x-2 w-full px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
};

export default Navbar;