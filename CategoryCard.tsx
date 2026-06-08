import { Link } from 'react-router-dom';
import type { Category } from '../../types';

interface Props {
  category: Category;
}

export function CategoryCard({ category }: Props) {
  return (
    <Link
      to={`/products?category=${category.id}`}
      className="group relative overflow-hidden rounded-xl aspect-[4/3] bg-secondary-100"
    >
      <img
        src={category.image_url || 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600'}
        alt={category.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/80 via-secondary-900/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors">
          {category.name}
        </h3>
        {category.description && (
          <p className="mt-1 text-sm text-secondary-300 line-clamp-2">
            {category.description}
          </p>
        )}
      </div>
    </Link>
  );
}
