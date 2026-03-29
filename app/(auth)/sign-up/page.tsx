'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getMe, getToken, removeToken } from '@/lib/api';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser]       = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();

    if (!token) {
      router.replace('/sign-in');
      return;
    }

    // Получаем данные текущего пользователя
    getMe(token)
      .then((data) => setUser(data))
      .catch(() => {
        removeToken();
        router.replace('/sign-in');
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    removeToken();
    router.push('/sign-in');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-800">
        <p className="text-white text-lg">Загрузка...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Шапка */}
      <header className="bg-black text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m13-9l2 9M9 21h6" />
            </svg>
          </div>
          <span className="font-semibold text-lg">Restaurant</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-300">
            {user?.firstName} {user?.lastName}
            <span className="ml-2 text-xs bg-gray-700 px-2 py-0.5 rounded-full">{user?.role}</span>
          </span>
          <button
            onClick={handleLogout}
            className="text-sm bg-white text-black px-4 py-1.5 rounded-full hover:bg-gray-200 transition-colors"
          >
            Выйти
          </button>
        </div>
      </header>

      {/* Контент */}
      <main className="max-w-4xl mx-auto mt-12 px-4">
        <div className="bg-white rounded-2xl shadow p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Добро пожаловать!</h1>

          <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
            <div><span className="font-medium">Имя:</span> {user?.firstName}</div>
            <div><span className="font-medium">Фамилия:</span> {user?.lastName}</div>
            <div><span className="font-medium">Username:</span> {user?.username}</div>
            <div><span className="font-medium">Телефон:</span> {user?.phoneNumber}</div>
            <div><span className="font-medium">Роль:</span> {user?.role}</div>
            <div><span className="font-medium">Статус:</span> {user?.isActive ? '✅ Активен' : '❌ Деактивирован'}</div>
          </div>
        </div>
      </main>
    </div>
  );
}
