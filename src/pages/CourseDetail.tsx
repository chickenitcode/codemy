import { useParams, useNavigate, Link } from 'react-router-dom';
import { Clock, Users, Star, Globe, BarChart3, PlayCircle, FileText, CheckCircle, Calendar } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { StarRating } from '../components/StarRating';
import { courses, enrollments, reviews } from '../mock-data';
import { useAuth } from '../contexts/AuthContext';

export function CourseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const course = courses.find((c) => c.slug === slug);
  const enrollment = enrollments.find((e) => e.courseId === course?.id && e.userId === user?.id);
  const courseReviews = reviews.filter((r) => r.courseId === course?.id);

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Course not found</h2>
          <Link to="/courses">
            <Button variant="primary">Browse Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  const formattedPrice = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(course.discountPrice || course.price);

  const originalPrice = course.discountPrice
    ? new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
      }).format(course.price)
    : null;

  const totalLessons = course.sections.reduce((acc, section) => acc + section.lessons.length, 0);

  const handleEnroll = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate(`/checkout/${course.id}`);
  };

  const handleGoToCourse = () => {
    navigate(`/learn/${course.slug}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="mb-4">
                <Badge variant="info">{course.level}</Badge>
              </div>
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-xl text-gray-300 mb-6">{course.description}</p>

              <div className="flex flex-wrap items-center gap-6 text-sm mb-6">
                <div className="flex items-center gap-2">
                  <StarRating rating={course.rating} showValue />
                  <span className="text-gray-300">({course.reviewsCount.toLocaleString()} reviews)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={18} />
                  <span>{course.studentsCount.toLocaleString()} students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} />
                  <span>{course.duration} hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe size={18} />
                  <span>{course.language}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={course.instructor.avatar}
                  alt={course.instructor.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm text-gray-400">Instructor</p>
                  <p className="font-medium">{course.instructor.name}</p>
                </div>
              </div>
            </div>

            <div>
              <Card className="sticky top-20">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <div className="mb-4">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-gray-900">{formattedPrice}</span>
                    {originalPrice && (
                      <span className="text-lg text-gray-500 line-through">{originalPrice}</span>
                    )}
                  </div>
                  {course.discountPrice && (
                    <Badge variant="danger">
                      {Math.round(((course.price - course.discountPrice) / course.price) * 100)}% OFF
                    </Badge>
                  )}
                </div>

                {enrollment ? (
                  <Button variant="primary" size="lg" fullWidth onClick={handleGoToCourse}>
                    <PlayCircle size={20} />
                    Go to Course
                  </Button>
                ) : (
                  <Button variant="primary" size="lg" fullWidth onClick={handleEnroll}>
                    Enroll Now
                  </Button>
                )}

                {course.hasLiveSessions && course.nextLiveSession && (
                  <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center gap-2 text-sm text-blue-900">
                      <Calendar size={16} />
                      <span className="font-medium">Next live session:</span>
                    </div>
                    <p className="text-sm text-blue-800 mt-1">
                      {new Date(course.nextLiveSession).toLocaleString('vi-VN')}
                    </p>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What you'll learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {course.learningOutcomes.map((outcome, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{outcome}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Skills you'll gain</h2>
              <div className="flex flex-wrap gap-2">
                {course.skills.map((skill, index) => (
                  <Badge key={index} variant="default" size="md">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Course content</h2>
              <div className="mb-4 flex items-center gap-4 text-sm text-gray-600">
                <span>{course.sections.length} sections</span>
                <span>•</span>
                <span>{totalLessons} lessons</span>
                <span>•</span>
                <span>{course.duration} hours total</span>
              </div>
              <div className="space-y-2">
                {course.sections.map((section) => (
                  <details key={section.id} className="border rounded-lg">
                    <summary className="cursor-pointer p-4 hover:bg-gray-50 font-medium">
                      <div className="flex justify-between items-center">
                        <span>{section.title}</span>
                        <span className="text-sm text-gray-500">{section.lessons.length} lessons</span>
                      </div>
                    </summary>
                    <div className="border-t">
                      {section.lessons.map((lesson) => (
                        <div key={lesson.id} className="flex items-center gap-3 p-4 hover:bg-gray-50">
                          <PlayCircle size={18} className="text-gray-400" />
                          <span className="flex-1 text-sm">{lesson.title}</span>
                          <span className="text-sm text-gray-500">{lesson.duration} min</span>
                        </div>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </Card>

            <Card>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Requirements</h2>
              <ul className="space-y-2">
                {course.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Student Reviews</h2>
              <div className="space-y-6">
                {courseReviews.map((review) => (
                  <div key={review.id} className="border-b pb-6 last:border-b-0">
                    <div className="flex items-start gap-3 mb-3">
                      <img
                        src={review.userAvatar}
                        alt={review.userName}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-gray-900">{review.userName}</span>
                          <span className="text-sm text-gray-500">
                            {new Date(review.createdAt).toLocaleDateString('vi-VN')}
                          </span>
                        </div>
                        <StarRating rating={review.overallRating} />
                      </div>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div>
            <Card className="sticky top-20">
              <h3 className="font-bold text-gray-900 mb-4">Instructor</h3>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={course.instructor.avatar}
                  alt={course.instructor.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-gray-900">{course.instructor.name}</p>
                  <p className="text-sm text-gray-600">{course.instructor.title}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Star size={16} className="text-yellow-400" />
                  <span>{course.instructor.rating} instructor rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-gray-400" />
                  <span>{course.instructor.studentsCount.toLocaleString()} students</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
