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
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Добро пожаловать в Laughing Bananza!
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Платформа для обмена контентом и общения
        </p>

        {isAuthenticated ? (
          <Card className="max-w-2xl mx-auto">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Привет, {user?.username}!
              </h2>
              <p className="text-gray-600 mb-6">
                Вы успешно вошли в систему. Теперь вы можете создавать посты, загружать медиа и общаться с другими пользователями.
              </p>
              <div className="flex justify-center space-x-4">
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
          <Card className="max-w-2xl mx-auto">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Начните прямо сейчас
              </h2>
              <p className="text-gray-600 mb-6">
                Зарегистрируйтесь или войдите в систему, чтобы начать использовать все возможности платформы.
              </p>
              <div className="flex justify-center space-x-4">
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

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Создавайте посты</h3>
            <p className="text-gray-600">
              Делитесь своими мыслями, идеями и контентом с сообществом
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Загружайте медиа</h3>
            <p className="text-gray-600">
              Добавляйте изображения и видео к своим постам
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Общайтесь</h3>
            <p className="text-gray-600">
              Взаимодействуйте с другими пользователями и получайте уведомления
            </p>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

