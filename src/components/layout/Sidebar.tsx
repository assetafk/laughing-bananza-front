import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../ui/Button';

interface NavItem {
  name: string;
  path: string;
  icon?: string;
  badge?: string;
}

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navigation: NavItem[] = isAuthenticated
    ? [
        { name: 'Главная', path: '/', icon: '🏠' },
        { name: 'Посты', path: '/posts', icon: '📝' },
        { name: 'Профиль', path: '/profile', icon: '👤' },
        { name: 'Уведомления', path: '/notifications', icon: '🔔' },
      ]
    : [
        { name: 'Главная', path: '/', icon: '🏠' },
        { name: 'Войти', path: '/login', icon: '🔐' },
        { name: 'Регистрация', path: '/register', icon: '📝' },
      ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#1e1e1e] border-r border-[#2d2d2d] flex flex-col z-40">
      {/* Logo/Header */}
      <div className="p-6 border-b border-[#2d2d2d]">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">LB</span>
          </div>
          <span className="text-white font-semibold text-lg">Laughing Bananza</span>
        </Link>
      </div>

      {/* User Info */}
      {isAuthenticated && user && (
        <div className="p-4 border-b border-[#2d2d2d]">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{user.username}</p>
              <p className="text-gray-400 text-xs truncate">{user.email}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1 scrollbar-hide">
        {navigation.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200
                ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-[#2d2d2d] hover:text-white'
                }
              `}
            >
              {item.icon && <span className="text-lg">{item.icon}</span>}
              <span className="font-medium">{item.name}</span>
              {item.badge && (
                <span className="ml-auto px-2 py-0.5 text-xs bg-purple-600 text-white rounded">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[#2d2d2d] space-y-3">
        {isAuthenticated && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="w-full"
          >
            Выйти
          </Button>
        )}
        <div className="text-xs text-gray-400">
          <p>© 2024 Laughing Bananza</p>
        </div>
      </div>
    </aside>
  );
};

