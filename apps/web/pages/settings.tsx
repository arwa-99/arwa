import { useState } from 'react';
import { useRouter } from 'next/router';
import { useMutation, useQuery } from 'react-query';
import { Layout } from '../components/Layout';
import { useSession } from '../context/SessionContext';
import { api } from '../lib/api';

export default function SettingsPage() {
  const router = useRouter();
  const { user, logout } = useSession();
  const [language, setLanguage] = useState(user?.language || 'en');
  const [theme, setTheme] = useState(user?.theme || 'light');
  const [shareLink, setShareLink] = useState('');
  const [showShareLink, setShowShareLink] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useQuery(
    'share-link',
    () => api.getShareLink(),
    {
      onSuccess: (data) => {
        setShareLink(data.link);
      },
    }
  );

  const updateSettingsMutation = useMutation(
    (settings: { language?: string; theme?: string }) =>
      api.updateSettings(settings),
    {
      onSuccess: () => {
        setSuccessMessage('Settings saved successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      },
    }
  );

  const handleLanguageChange = async (newLanguage: string) => {
    setLanguage(newLanguage);
    await updateSettingsMutation.mutateAsync({ language: newLanguage });
  };

  const handleThemeChange = async (newTheme: string) => {
    setTheme(newTheme);
    await updateSettingsMutation.mutateAsync({ theme: newTheme });
  };

  const handleLogout = async () => {
    try {
      await api.logout();
      logout();
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const copyShareLink = () => {
    if (shareLink) {
      navigator.clipboard.writeText(shareLink);
      setSuccessMessage('Share link copied to clipboard!');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account and preferences</p>

        {successMessage && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-600 text-sm">
            {successMessage}
          </div>
        )}

        <div className="mt-8 space-y-6">
          {/* Account Section */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Account</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <div className="px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900">
                  {user?.email}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <div className="px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900">
                  {user?.name}
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Preferences Section */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Preferences</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Language
                </label>
                <select
                  value={language}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                  <option value="de">Deutsch</option>
                  <option value="zh">中文</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Theme
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="theme"
                      value="light"
                      checked={theme === 'light'}
                      onChange={(e) => handleThemeChange(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">Light</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="theme"
                      value="dark"
                      checked={theme === 'dark'}
                      onChange={(e) => handleThemeChange(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">Dark</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Share Section */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Share</h2>

            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Share your progress and learning goals with others
              </p>

              <button
                onClick={() => setShowShareLink(!showShareLink)}
                className="w-full px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition"
              >
                {showShareLink ? 'Hide' : 'Show'} Share Link
              </button>

              {showShareLink && shareLink && (
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value={shareLink}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-900"
                  />
                  <button
                    onClick={copyShareLink}
                    className="px-4 py-2 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 transition"
                  >
                    Copy
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
