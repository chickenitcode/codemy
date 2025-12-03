import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Code2, Database, Palette, TrendingUp, FolderKanban } from 'lucide-react';
import { Button } from '../components/Button';
import { CourseCard } from '../components/CourseCard';
import { courses, categories } from '../mock-data';
import { useAuth } from '../contexts/AuthContext';

const iconMap: Record<string, React.ElementType> = {
  BarChart3,
  Code2,
  Database,
  Palette,
  TrendingUp,
  FolderKanban,
};

export function Landing() {
  const { isAuthenticated } = useAuth();
  const featuredCourses = courses.filter(c => c.featured);

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Transform Your Career with Expert-Led Courses
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Learn Business Analysis, Programming, Data Science, and more from industry experts. Start your journey to success today.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/courses">
                <Button variant="primary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  Browse Courses
                  <ArrowRight size={20} />
                </Button>
              </Link>
              {!isAuthenticated && (
                <Link to="/register">
                  <Button variant="ghost" size="lg" className="border-2 border-white text-white hover:bg-white/10">
                    Get Started Free
                  </Button>
                </Link>
              )}
            </div>
            <div className="mt-12 flex items-center gap-8 text-sm">
              <div>
                <div className="text-3xl font-bold">50,000+</div>
                <div className="text-blue-200">Students</div>
              </div>
              <div>
                <div className="text-3xl font-bold">100+</div>
                <div className="text-blue-200">Courses</div>
              </div>
              <div>
                <div className="text-3xl font-bold">4.8</div>
                <div className="text-blue-200">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore Top Categories</h2>
            <p className="text-lg text-gray-600">Choose from our wide range of learning paths</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => {
              const IconComponent = iconMap[category.icon];
              return (
                <Link
                  key={category.id}
                  to={`/courses?category=${category.slug}`}
                  className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md hover:border-blue-300 transition-all duration-200 flex flex-col items-center text-center group"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-blue-600 transition-colors">
                    <IconComponent className="text-blue-600 group-hover:text-white transition-colors" size={24} />
                  </div>
                  <span className="text-sm font-medium text-gray-900">{category.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Courses</h2>
              <p className="text-lg text-gray-600">Most popular courses chosen by our students</p>
            </div>
            <Link to="/courses">
              <Button variant="ghost">
                View All Courses
                <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of students transforming their careers
          </p>
          <Link to={isAuthenticated ? '/courses' : '/register'}>
            <Button variant="primary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              {isAuthenticated ? 'Browse Courses' : 'Get Started Today'}
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
