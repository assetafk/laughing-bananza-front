import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';

export const NotFound: React.FC = () => {
  return (
    <Layout>
      <div className="text-center py-16">
        <h1 className="text-9xl font-bold text-gray-300">404</h1>
        <h2 className="text-3xl font-semibold text-gray-900 mt-4 mb-2">
          Страница не найдена
        </h2>
        <p className="text-gray-600 mb-8">
          Извините, запрашиваемая страница не существует.
        </p>
        <Link to="/">
          <Button variant="primary">Вернуться на главную</Button>
        </Link>
      </div>
    </Layout>
  );
};

