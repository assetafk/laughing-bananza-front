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
      <div className="max-w-md mx-auto mt-12">
        <Card title="Регистрация">
          <RegisterForm onSuccess={handleSuccess} />
          <div className="mt-4 text-center text-sm">
            <span className="text-gray-600">Уже есть аккаунт? </span>
            <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
              Войти
            </Link>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

