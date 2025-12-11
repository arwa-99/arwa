import { useState } from 'react';
import { useRouter } from 'next/router';
import { AxiosError } from 'axios';
import { useSession } from '../context/SessionContext';
import { api } from '../lib/api';

interface Subject {
  name: string;
  lessons: number;
  deadline: string;
}

export default function OnboardingPage() {
  const router = useRouter();
  const { user } = useSession();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [subjects, setSubjects] = useState<Subject[]>([
    { name: '', lessons: 1, deadline: '' },
  ]);
  const [dailyHours, setDailyHours] = useState(2);
  const [goal, setGoal] = useState('');

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Redirecting...</p>
      </div>
    );
  }

  const handleAddSubject = () => {
    setSubjects([...subjects, { name: '', lessons: 1, deadline: '' }]);
  };

  const handleUpdateSubject = (
    index: number,
    field: keyof Subject,
    value: string | number
  ) => {
    const updated = [...subjects];
    updated[index] = { ...updated[index], [field]: value };
    setSubjects(updated);
  };

  const handleRemoveSubject = (index: number) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await api.submitOnboarding({
        subjects: subjects.map((s) => s.name),
        dailyHours,
        goal,
      });
      router.push('/dashboard');
    } catch (err) {
      const error = err as AxiosError<{ message: string }> | unknown;
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as AxiosError<{ message: string }>;
        setError(axiosError.response?.data?.message || 'Onboarding failed');
      } else {
        setError('Onboarding failed');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-2 text-gray-900">Let&apos;s Set Up Your Study Plan</h1>
        <p className="text-gray-600 mb-8">
          Answer a few quick questions to get started
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              What&apos;s your main study goal?
            </label>
            <textarea
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows={3}
              placeholder="E.g., Pass my final exams, Learn JavaScript, etc."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              How many hours can you study daily?
            </label>
            <input
              type="number"
              min="0.5"
              step="0.5"
              max="16"
              value={dailyHours}
              onChange={(e) => setDailyHours(parseFloat(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="block text-sm font-medium text-gray-700">
                What subjects will you study?
              </label>
              <button
                type="button"
                onClick={handleAddSubject}
                className="text-indigo-600 hover:text-indigo-700 font-medium text-sm"
              >
                + Add Subject
              </button>
            </div>

            <div className="space-y-4">
              {subjects.map((subject, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg space-y-3">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">
                      Subject Name
                    </label>
                    <input
                      type="text"
                      value={subject.name}
                      onChange={(e) =>
                        handleUpdateSubject(index, 'name', e.target.value)
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="E.g., Mathematics"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">
                        Number of Lessons
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={subject.lessons}
                        onChange={(e) =>
                          handleUpdateSubject(
                            index,
                            'lessons',
                            parseInt(e.target.value)
                          )
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-1">
                        Deadline
                      </label>
                      <input
                        type="date"
                        value={subject.deadline}
                        onChange={(e) =>
                          handleUpdateSubject(index, 'deadline', e.target.value)
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                      />
                    </div>
                  </div>

                  {subjects.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSubject(index)}
                      className="text-red-600 hover:text-red-700 font-medium text-sm"
                    >
                      Remove Subject
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 px-4 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {isLoading ? 'Setting up...' : 'Complete Setup'}
          </button>
        </form>
      </div>
    </div>
  );
}
