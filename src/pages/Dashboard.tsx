import { Link } from 'react-router-dom';
import { PlayCircle, Download, Clock, CheckCircle, BookOpen } from 'lucide-react';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Progress } from '../components/Progress';
import { Button } from '../components/Button';
import { courses, enrollments, certificates } from '../mock-data';
import { useAuth } from '../contexts/AuthContext';

export function Dashboard() {
  const { user } = useAuth();

  const userEnrollments = enrollments.filter((e) => e.userId === user?.id);
  const userCertificates = certificates.filter((c) => c.userId === user?.id);

  const enrolledCourses = userEnrollments.map((enrollment) => {
    const course = courses.find((c) => c.id === enrollment.courseId);
    return { ...enrollment, course };
  });

  const inProgressCourses = enrolledCourses.filter((e) => e.status === 'in_progress');
  const completedCourses = enrolledCourses.filter((e) => e.status === 'completed');
  const notStartedCourses = enrolledCourses.filter((e) => e.status === 'not_started');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success">Completed</Badge>;
      case 'in_progress':
        return <Badge variant="info">In Progress</Badge>;
      case 'not_started':
        return <Badge variant="default">Not Started</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Learning</h1>
          <p className="text-gray-600">Track your progress and continue learning</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Courses</p>
                <p className="text-3xl font-bold text-gray-900">{enrolledCourses.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <BookOpen className="text-blue-600" size={24} />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">In Progress</p>
                <p className="text-3xl font-bold text-gray-900">{inProgressCourses.length}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="text-orange-600" size={24} />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Completed</p>
                <p className="text-3xl font-bold text-gray-900">{completedCourses.length}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="text-green-600" size={24} />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Certificates</p>
                <p className="text-3xl font-bold text-gray-900">{userCertificates.length}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Download className="text-purple-600" size={24} />
              </div>
            </div>
          </Card>
        </div>

        {inProgressCourses.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Continue Learning</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inProgressCourses.map((enrollment) => (
                <Card key={enrollment.id} padding="none" hover>
                  <img
                    src={enrollment.course?.thumbnail}
                    alt={enrollment.course?.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <div className="mb-2">{getStatusBadge(enrollment.status)}</div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
                      {enrollment.course?.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">{enrollment.course?.instructor.name}</p>
                    <Progress value={enrollment.progress} showLabel className="mb-4" />
                    <div className="text-sm text-gray-600 mb-4">
                      {enrollment.lessonsCompleted} of {enrollment.totalLessons} lessons completed
                    </div>
                    <Link to={`/learn/${enrollment.course?.slug}`}>
                      <Button variant="primary" size="md" fullWidth>
                        <PlayCircle size={18} />
                        Continue Learning
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {notStartedCourses.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Not Started</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {notStartedCourses.map((enrollment) => (
                <Card key={enrollment.id} padding="none" hover>
                  <img
                    src={enrollment.course?.thumbnail}
                    alt={enrollment.course?.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <div className="mb-2">{getStatusBadge(enrollment.status)}</div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
                      {enrollment.course?.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">{enrollment.course?.instructor.name}</p>
                    <Link to={`/learn/${enrollment.course?.slug}`}>
                      <Button variant="primary" size="md" fullWidth>
                        <PlayCircle size={18} />
                        Start Learning
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {completedCourses.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Completed Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedCourses.map((enrollment) => {
                const certificate = userCertificates.find((c) => c.courseId === enrollment.courseId);
                return (
                  <Card key={enrollment.id} padding="none" hover>
                    <img
                      src={enrollment.course?.thumbnail}
                      alt={enrollment.course?.title}
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-4">
                      <div className="mb-2">{getStatusBadge(enrollment.status)}</div>
                      <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
                        {enrollment.course?.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">{enrollment.course?.instructor.name}</p>
                      <p className="text-sm text-green-600 mb-4">
                        Completed on {new Date(enrollment.completedAt!).toLocaleDateString('vi-VN')}
                      </p>
                      <div className="space-y-2">
                        {certificate && (
                          <Button variant="primary" size="md" fullWidth>
                            <Download size={18} />
                            Download Certificate
                          </Button>
                        )}
                        <Link to={`/learn/${enrollment.course?.slug}`}>
                          <Button variant="ghost" size="md" fullWidth>
                            Review Course
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {enrolledCourses.length === 0 && (
          <Card className="text-center py-12">
            <BookOpen size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No courses yet</h3>
            <p className="text-gray-600 mb-6">Start your learning journey by enrolling in a course</p>
            <Link to="/courses">
              <Button variant="primary" size="lg">
                Browse Courses
              </Button>
            </Link>
          </Card>
        )}
      </div>
    </div>
  );
}
