import { Clock, Users, Star } from 'lucide-react';
import { Course } from '../types';
import { Card } from './Card';
import { Badge } from './Badge';
import { Link } from 'react-router-dom';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const formattedPrice = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(course.discountPrice || course.price);

  const originalPrice = course.discountPrice ? new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(course.price) : null;

  return (
    <Link to={`/courses/${course.slug}`}>
      <Card padding="none" hover className="h-full overflow-hidden">
        <div className="relative">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-48 object-cover"
          />
          {course.featured && (
            <div className="absolute top-3 left-3">
              <Badge variant="warning">Featured</Badge>
            </div>
          )}
          <div className="absolute top-3 right-3">
            <Badge variant="info">{course.level}</Badge>
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <img
              src={course.instructor.avatar}
              alt={course.instructor.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-sm text-gray-600">{course.instructor.name}</span>
          </div>
          <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2 min-h-[3.5rem]">
            {course.title}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{course.shortDescription}</p>
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
            <div className="flex items-center gap-1">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{course.rating}</span>
              <span>({course.reviewsCount.toLocaleString()})</span>
            </div>
            <div className="flex items-center gap-1">
              <Users size={16} />
              <span>{course.studentsCount.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={16} />
              <span>{course.duration}h</span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t">
            <div>
              <span className="text-xl font-bold text-gray-900">{formattedPrice}</span>
              {originalPrice && (
                <span className="ml-2 text-sm text-gray-500 line-through">{originalPrice}</span>
              )}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
