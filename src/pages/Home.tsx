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
      <div>
        <h1 className="section-title">
          Добро пожаловать в Laughing Bananza!
        </h1>
        <p className="section-description">
          Платформа для обмена контентом и общения
        </p>

        {isAuthenticated ? (
          <Card className="max-w-3xl mb-12">
            <div>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Привет, {user?.username}!
              </h2>
              <p className="text-gray-400 mb-6">
                Вы успешно вошли в систему. Теперь вы можете создавать посты, загружать медиа и общаться с другими пользователями.
              </p>
              <div className="flex space-x-4">
                <Link to="/posts">
                  <Button variant="primary">Перейти к постам</Button>
                </Link>
                <Link to="/profile">
                  <Button variant="outline">Мой профиль</Button>
                </Link>
              </div>
            </div>
          </Card>
        ) : (
          <Card className="max-w-3xl mb-12">
            <div>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Начните прямо сейчас
              </h2>
              <p className="text-gray-400 mb-6">
                Зарегистрируйтесь или войдите в систему, чтобы начать использовать все возможности платформы.
              </p>
              <div className="flex space-x-4">
                <Link to="/register">
                  <Button variant="primary">Регистрация</Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline">Войти</Button>
                </Link>
              </div>
            </div>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <div className="text-center">
              <div className="text-5xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-white mb-3">Создавайте посты</h3>
              <p className="text-gray-400">
                Делитесь своими мыслями, идеями и контентом с сообществом
              </p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-5xl mb-4">🎬</div>
              <h3 className="text-xl font-semibold text-white mb-3">Загружайте медиа</h3>
              <p className="text-gray-400">
                Добавляйте изображения и видео к своим постам
              </p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-5xl mb-4">💬</div>
              <h3 className="text-xl font-semibold text-white mb-3">Общайтесь</h3>
              <p className="text-gray-400">
                Взаимодействуйте с другими пользователями и получайте уведомления
              </p>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

