import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { Layout } from '../../components/Layout';
import { api } from '../../lib/api';

interface PlanSubject {
  name: string;
  lessons: number;
  deadline: string;
  progress?: number;
}

interface StudyPlan {
  subjects: PlanSubject[];
}

export default function StudyPlanPage() {
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [subjects, setSubjects] = useState<PlanSubject[]>([]);

  const { isLoading, error } = useQuery<StudyPlan>(
    'study-plan',
    () => api.getStudyPlan(),
    {
      onSuccess: (data) => {
        setSubjects(data.subjects);
      },
    }
  );

  const updatePlanMutation = useMutation(
    (updatedData: { subjects: PlanSubject[] }) =>
      api.updateStudyPlan(updatedData),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('study-plan');
        setIsEditing(false);
      },
    }
  );

  const handleUpdateSubject = (
    index: number,
    field: keyof PlanSubject,
    value: string | number
  ) => {
    const updated = [...subjects];
    updated[index] = { ...updated[index], [field]: value };
    setSubjects(updated);
  };

  const handleAddSubject = () => {
    setSubjects([
      ...subjects,
      {
        name: '',
        lessons: 1,
        deadline: '',
        progress: 0,
      },
    ]);
  };

  const handleRemoveSubject = (index: number) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter((_, i) => i !== index));
    }
  };

  const handleSave = async () => {
    await updatePlanMutation.mutateAsync({
      subjects,
    });
  };

  const getProgressColor = (progress: number = 0) => {
    if (progress >= 100) return 'bg-green-500';
    if (progress >= 75) return 'bg-yellow-500';
    if (progress >= 50) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const calculateDaysRemaining = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diff = deadlineDate.getTime() - today.getTime();
    const days = Math.ceil(diff / (1000 * 3600 * 24));
    return days;
  };

  if (error) {
    return (
      <Layout>
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
          Failed to load study plan
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Study Plan</h1>
            <p className="text-gray-600 mt-1">
              Track your learning progress
            </p>
          </div>

          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition"
            >
              Edit Plan
            </button>
          )}
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading study plan...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {subjects.map((subject, index) => {
              const daysLeft = calculateDaysRemaining(subject.deadline);
              const progress = subject.progress || 0;

              return (
                <div
                  key={index}
                  className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition"
                >
                  {isEditing ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Subject Name
                        </label>
                        <input
                          type="text"
                          value={subject.name}
                          onChange={(e) =>
                            handleUpdateSubject(index, 'name', e.target.value)
                          }
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Lessons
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
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Deadline
                          </label>
                          <input
                            type="date"
                            value={subject.deadline}
                            onChange={(e) =>
                              handleUpdateSubject(index, 'deadline', e.target.value)
                            }
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>
                      </div>

                      {subjects.length > 1 && (
                        <button
                          onClick={() => handleRemoveSubject(index)}
                          className="text-red-600 hover:text-red-700 font-medium text-sm"
                        >
                          Remove Subject
                        </button>
                      )}
                    </div>
                  ) : (
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900">
                            {subject.name}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {subject.lessons} lessons
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-700">
                            {daysLeft > 0 ? `${daysLeft} days left` : 'Deadline passed'}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">{subject.deadline}</p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-gray-700">
                            Progress
                          </span>
                          <span className="text-sm font-medium text-gray-900">
                            {progress}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className={`h-full rounded-full transition-all ${getProgressColor(
                              progress
                            )}`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {isEditing && (
              <button
                onClick={handleAddSubject}
                className="w-full py-3 px-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-indigo-500 hover:text-indigo-600 font-medium transition"
              >
                + Add Subject
              </button>
            )}

            {isEditing && (
              <div className="flex gap-4">
                <button
                  onClick={handleSave}
                  disabled={updatePlanMutation.isLoading}
                  className="flex-1 py-2 px-4 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition"
                >
                  {updatePlanMutation.isLoading ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 py-2 px-4 bg-gray-300 text-gray-900 font-medium rounded-lg hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
