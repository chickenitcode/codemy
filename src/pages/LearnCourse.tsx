import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Check, FileText, MessageSquare, BookmarkPlus, Play } from 'lucide-react';
import { Button } from '../components/Button';
import { Progress } from '../components/Progress';
import { courses } from '../mock-data';

export function LearnCourse() {
  const { slug } = useParams<{ slug: string }>();
  const course = courses.find((c) => c.slug === slug);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentLessonId, setCurrentLessonId] = useState(course?.sections[0]?.lessons[0]?.id);
  const [activeTab, setActiveTab] = useState<'notes' | 'qa' | 'resources'>('notes');

  if (!course) {
    return <div>Course not found</div>;
  }

  const allLessons = course.sections.flatMap((s) => s.lessons);
  const currentLesson = allLessons.find((l) => l.id === currentLessonId);
  const currentIndex = allLessons.findIndex((l) => l.id === currentLessonId);
  const totalLessons = allLessons.length;
  const completedLessons = allLessons.filter((l) => l.completed).length;
  const progress = (completedLessons / totalLessons) * 100;

  const goToNextLesson = () => {
    if (currentIndex < totalLessons - 1) {
      setCurrentLessonId(allLessons[currentIndex + 1].id);
    }
  };

  const goToPreviousLesson = () => {
    if (currentIndex > 0) {
      setCurrentLessonId(allLessons[currentIndex - 1].id);
    }
  };

  const markAsCompleted = () => {
    console.log('Mark lesson as completed');
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <div className="bg-white border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/dashboard">
            <Button variant="ghost" size="sm">
              <ChevronLeft size={18} />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="font-semibold text-gray-900 hidden md:block">{course.title}</h1>
        </div>
        <div className="flex-1 max-w-md mx-4">
          <Progress value={progress} showLabel size="sm" />
        </div>
        <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? 'Hide' : 'Show'} Curriculum
        </Button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {sidebarOpen && (
          <div className="w-80 bg-white border-r overflow-y-auto">
            <div className="p-4 border-b">
              <h2 className="font-bold text-gray-900 mb-1">Course Content</h2>
              <p className="text-sm text-gray-600">
                {completedLessons} / {totalLessons} lessons completed
              </p>
            </div>
            <div>
              {course.sections.map((section) => (
                <details key={section.id} open className="border-b">
                  <summary className="cursor-pointer p-4 hover:bg-gray-50 font-medium text-sm">
                    {section.title}
                  </summary>
                  <div>
                    {section.lessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        onClick={() => setCurrentLessonId(lesson.id)}
                        className={`w-full text-left px-4 py-3 text-sm flex items-center gap-3 hover:bg-gray-50 ${
                          currentLessonId === lesson.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''
                        }`}
                      >
                        {lesson.completed ? (
                          <Check size={16} className="text-green-600 flex-shrink-0" />
                        ) : (
                          <Play size={16} className="text-gray-400 flex-shrink-0" />
                        )}
                        <span className="flex-1">{lesson.title}</span>
                        <span className="text-xs text-gray-500">{lesson.duration}m</span>
                      </button>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}

        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            <div className="bg-black aspect-video flex items-center justify-center">
              <div className="text-center text-white">
                <Play size={64} className="mx-auto mb-4 opacity-50" />
                <p className="text-lg">Video Player Placeholder</p>
                <p className="text-sm opacity-75">Lesson: {currentLesson?.title}</p>
              </div>
            </div>

            <div className="p-6">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentLesson?.title}</h2>
                    <p className="text-gray-600">
                      Lesson {currentIndex + 1} of {totalLessons}
                    </p>
                  </div>
                  {!currentLesson?.completed && (
                    <Button variant="primary" onClick={markAsCompleted}>
                      <Check size={18} />
                      Mark as Completed
                    </Button>
                  )}
                </div>

                <div className="prose max-w-none mb-8">
                  <p className="text-gray-700">{currentLesson?.content}</p>
                </div>

                {currentLesson?.attachments && currentLesson.attachments.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Attachments</h3>
                    <div className="space-y-2">
                      {currentLesson.attachments.map((attachment) => (
                        <a
                          key={attachment.id}
                          href={attachment.url}
                          className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50"
                        >
                          <FileText size={20} className="text-gray-400" />
                          <div className="flex-1">
                            <p className="font-medium text-sm text-gray-900">{attachment.name}</p>
                            <p className="text-xs text-gray-500">
                              {(attachment.size / 1024).toFixed(0)} KB
                            </p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-6 border-t">
                  <Button
                    variant="ghost"
                    onClick={goToPreviousLesson}
                    disabled={currentIndex === 0}
                  >
                    <ChevronLeft size={18} />
                    Previous Lesson
                  </Button>
                  <Button
                    variant="primary"
                    onClick={goToNextLesson}
                    disabled={currentIndex === totalLessons - 1}
                  >
                    Next Lesson
                    <ChevronRight size={18} />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="h-96 border-t bg-white">
            <div className="flex border-b">
              <button
                onClick={() => setActiveTab('notes')}
                className={`px-6 py-3 text-sm font-medium border-b-2 ${
                  activeTab === 'notes'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  <BookmarkPlus size={18} />
                  Notes
                </div>
              </button>
              <button
                onClick={() => setActiveTab('qa')}
                className={`px-6 py-3 text-sm font-medium border-b-2 ${
                  activeTab === 'qa'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  <MessageSquare size={18} />
                  Q&A
                </div>
              </button>
              <button
                onClick={() => setActiveTab('resources')}
                className={`px-6 py-3 text-sm font-medium border-b-2 ${
                  activeTab === 'resources'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  <FileText size={18} />
                  Resources
                </div>
              </button>
            </div>

            <div className="p-4 overflow-y-auto h-[calc(100%-49px)]">
              {activeTab === 'notes' && (
                <div>
                  <textarea
                    placeholder="Take notes while learning..."
                    className="w-full h-full p-3 border rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              )}
              {activeTab === 'qa' && (
                <div className="text-center py-8 text-gray-500">
                  <MessageSquare size={48} className="mx-auto mb-3 text-gray-400" />
                  <p>No questions yet. Be the first to ask!</p>
                </div>
              )}
              {activeTab === 'resources' && (
                <div className="space-y-2">
                  {currentLesson?.attachments && currentLesson.attachments.length > 0 ? (
                    currentLesson.attachments.map((attachment) => (
                      <a
                        key={attachment.id}
                        href={attachment.url}
                        className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50"
                      >
                        <FileText size={20} className="text-gray-400" />
                        <span className="text-sm">{attachment.name}</span>
                      </a>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <FileText size={48} className="mx-auto mb-3 text-gray-400" />
                      <p>No resources for this lesson</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
