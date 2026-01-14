import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAuthStore } from '../store/authStore';

export const Home: React.FC = () => {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <Layout>
      <div className="relative">
        {/* Декоративные элементы фона */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          {/* Градиентные круги */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl"></div>
          
          {/* Декоративная сетка */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#2d2d2d_1px,transparent_1px),linear-gradient(to_bottom,#2d2d2d_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
        </div>

        {/* Заголовок с улучшенным дизайном */}
        <div className="relative z-10 mb-12">
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg">
              <span className="text-4xl">🎉</span>
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                Добро пожаловать в Laughing Bananza!
              </h1>
              <p className="text-xl text-gray-400">
                Платформа для обмена контентом и общения
              </p>
            </div>
          </div>

          {/* Статистика или быстрые действия */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <div className="dashboard-card">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">👥</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">1000+</p>
                  <p className="text-sm text-gray-400">Активных пользователей</p>
                </div>
              </div>
            </div>
            <div className="dashboard-card">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📝</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">5000+</p>
                  <p className="text-sm text-gray-400">Постов создано</p>
                </div>
              </div>
            </div>
            <div className="dashboard-card">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💬</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">10000+</p>
                  <p className="text-sm text-gray-400">Сообщений отправлено</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Основной контент */}
        <div className="relative z-10">
          {isAuthenticated ? (
            <Card className="max-w-4xl mb-12">
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    {user?.username?.charAt(0).toUpperCase() || 'U'}
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-3xl font-semibold text-white mb-3">
                    Привет, {user?.username}! 👋
                  </h2>
                  <p className="text-gray-400 mb-6 text-lg">
                    Вы успешно вошли в систему. Теперь вы можете создавать посты, загружать медиа и общаться с другими пользователями.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link to="/posts">
                      <Button variant="primary" size="lg">📝 Перейти к постам</Button>
                    </Link>
                    <Link to="/profile">
                      <Button variant="outline" size="lg">👤 Мой профиль</Button>
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="max-w-4xl mb-12">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6 shadow-lg">
                  <span className="text-4xl">🚀</span>
                </div>
                <h2 className="text-3xl font-semibold text-white mb-4">
                  Начните прямо сейчас
                </h2>
                <p className="text-gray-400 mb-8 text-lg max-w-2xl mx-auto">
                  Зарегистрируйтесь или войдите в систему, чтобы начать использовать все возможности платформы. Присоединяйтесь к нашему растущему сообществу!
                </p>
                <div className="flex justify-center space-x-4">
                  <Link to="/register">
                    <Button variant="primary" size="lg">📝 Регистрация</Button>
                  </Link>
                  <Link to="/login">
                    <Button variant="outline" size="lg">🔐 Войти</Button>
                  </Link>
                </div>
              </div>
            </Card>
          )}

        {/* Функции платформы */}
        <div className="relative z-10 mb-12">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Возможности платформы</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="group hover:scale-105 transition-transform duration-300">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-2xl mb-6 group-hover:from-blue-500/30 group-hover:to-blue-600/30 transition-all">
                  <span className="text-5xl">📝</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Создавайте посты</h3>
                <p className="text-gray-400 leading-relaxed">
                  Делитесь своими мыслями, идеями и контентом с сообществом. Выражайте себя свободно!
                </p>
              </div>
            </Card>
            <Card className="group hover:scale-105 transition-transform duration-300">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-2xl mb-6 group-hover:from-purple-500/30 group-hover:to-purple-600/30 transition-all">
                  <span className="text-5xl">🎬</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Загружайте медиа</h3>
                <p className="text-gray-400 leading-relaxed">
                  Добавляйте изображения и видео к своим постам. Визуализируйте свои идеи!
                </p>
              </div>
            </Card>
            <Card className="group hover:scale-105 transition-transform duration-300">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-2xl mb-6 group-hover:from-green-500/30 group-hover:to-green-600/30 transition-all">
                  <span className="text-5xl">💬</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Общайтесь</h3>
                <p className="text-gray-400 leading-relaxed">
                  Взаимодействуйте с другими пользователями и получайте уведомления о важных событиях.
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* Дополнительная информация */}
        <div className="relative z-10">
          <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">Почему выбирают нас?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <span className="text-blue-500 text-xl">✓</span>
                    <span className="text-gray-300">Быстрая и надежная платформа</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-blue-500 text-xl">✓</span>
                    <span className="text-gray-300">Безопасность ваших данных</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-blue-500 text-xl">✓</span>
                    <span className="text-gray-300">Удобный и интуитивный интерфейс</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-blue-500 text-xl">✓</span>
                    <span className="text-gray-300">Активное сообщество пользователей</span>
                  </li>
                </ul>
              </div>
              <div className="flex justify-center">
                <div className="w-64 h-64 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-3xl flex items-center justify-center">
                  <span className="text-8xl">🌟</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
        </div>
      </div>
    </Layout>
  );
};

