import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Layout } from '../../components/layout/Layout';
import { Card } from '../../components/ui/Card';
import { LoginForm } from '../../components/features/auth/LoginForm';

export const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/');
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto mt-12">
        <Card title="Вход в систему">
          <LoginForm onSuccess={handleSuccess} />
          <div className="mt-4 text-center text-sm">
            <span className="text-gray-600">Нет аккаунта? </span>
            <Link to="/register" className="text-blue-600 hover:text-blue-700 font-medium">
              Зарегистрироваться
            </Link>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

