import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';

export const NotFound: React.FC = () => {
  return (
    <Layout>
      <div className="text-center py-20">
        <h1 className="text-9xl font-bold text-blue-600 mb-4">404</h1>
        <h2 className="text-4xl font-semibold text-white mt-6 mb-4">
          Страница не найдена
        </h2>
        <p className="text-gray-400 mb-10 text-lg">
          Извините, запрашиваемая страница не существует.
        </p>
        <Link to="/">
          <Button variant="primary" size="lg">Вернуться на главную</Button>
        </Link>
      </div>
    </Layout>
  );
};

