import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Layout } from '../../components/layout/Layout';
import { Card } from '../../components/ui/Card';
import { RegisterForm } from '../../components/features/auth/RegisterForm';

export const Register: React.FC = () => {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/');
  };

  return (
    <Layout>
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] relative">
        {/* Декоративные элементы фона */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Градиентные круги */}
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl"></div>
          
          {/* Декоративные линии */}
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
        </div>

        {/* Форма по центру */}
        <div className="relative z-10 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
              <span className="text-3xl">📝</span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Создайте аккаунт</h1>
            <p className="text-gray-400">Присоединяйтесь к нашему сообществу</p>
          </div>

          <Card title="Регистрация">
            <RegisterForm onSuccess={handleSuccess} />
            <div className="mt-6 text-center text-sm">
              <span className="text-gray-400">Уже есть аккаунт? </span>
              <Link to="/login" className="text-blue-500 hover:text-blue-400 font-medium transition-colors duration-200">
                Войти
              </Link>
            </div>
          </Card>

          {/* Дополнительная информация */}
          <div className="mt-8 text-center">
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <span>✓</span>
                <span>Бесплатно</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>✓</span>
                <span>Безопасно</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>✓</span>
                <span>Быстро</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

