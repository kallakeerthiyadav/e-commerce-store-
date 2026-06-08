import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Minus, Plus, ShoppingCart, Heart, Share2, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { getProductBySlug, getProducts } from '../lib/api';
import { Loading } from '../components/ui/Loading';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/ui/ProductCard';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';

export function ProductDetailsPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAdding, setIsAdding] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!slug) return;
      setLoading(true);
      try {
        const productData = await getProductBySlug(slug);
        setProduct(productData);

        // Fetch related products
        if (productData.category_id) {
          const related = await getProducts({ category: productData.category_id, limit: 4 });
          setRelatedProducts(related.filter(p => p.id !== productData.id).slice(0, 4));
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  const handleAddToCart = async () => {
    if (!product) return;
    setIsAdding(true);
    try {
      await addItem(product, quantity);
      setTimeout(() => setIsAdding(false), 1000);
    } catch (error) {
      console.error('Failed to add to cart:', error);
      setIsAdding(false);
    }
  };

  if (loading) return <Loading text="Loading product..." />;
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-secondary-900 mb-4">Product not found</h2>
          <Link to="/products" className="text-primary-600 hover:underline">
            Browse all products
          </Link>
        </div>
      </div>
    );
  }

  const discount = product.compare_at_price
    ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
    : 0;

  const nextImage = () => {
    setSelectedImage(prev => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setSelectedImage(prev => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center space-x-2 text-sm text-secondary-500">
          <Link to="/" className="hover:text-primary-600">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-primary-600">Products</Link>
          {product.category && (
            <>
              <span>/</span>
              <Link
                to={`/products?category=${product.category_id}`}
                className="hover:text-primary-600"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-secondary-900">{product.name}</span>
        </nav>

        {/* Product Details */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-secondary-100 rounded-2xl overflow-hidden group">
              <img
                src={product.images[selectedImage] || 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {discount > 0 && (
                  <span className="px-3 py-1 bg-error-500 text-white text-sm font-bold rounded-full">
                    -{discount}% OFF
                  </span>
                )}
                {product.quantity < 10 && product.quantity > 0 && (
                  <span className="px-3 py-1 bg-warning-500 text-white text-sm font-bold rounded-full">
                    Only {product.quantity} left!
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Gallery */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-primary-600 ring-2 ring-primary-200'
                        : 'border-transparent hover:border-secondary-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:pl-4">
            {product.category && (
              <Link
                to={`/products?category=${product.category_id}`}
                className="text-sm text-primary-600 font-medium hover:underline uppercase tracking-wide"
              >
                {product.category.name}
              </Link>
            )}

            <h1 className="mt-2 text-3xl md:text-4xl font-bold text-secondary-900">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-4 flex items-center gap-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-warning-400 fill-current'
                        : 'text-secondary-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-secondary-600">
                {product.rating.toFixed(1)} ({product.reviews_count} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-4xl font-bold text-secondary-900">
                ${product.price.toFixed(2)}
              </span>
              {product.compare_at_price && (
                <>
                  <span className="text-xl text-secondary-400 line-through">
                    ${product.compare_at_price.toFixed(2)}
                  </span>
                  <span className="text-success-600 font-medium">
                    Save ${(product.compare_at_price - product.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>

            {/* Stock Status */}
            <div className="mt-4 flex items-center gap-2">
              {product.quantity > 0 ? (
                <>
                  <Check className="w-5 h-5 text-success-500" />
                  <span className="text-success-600 font-medium">In Stock</span>
                </>
              ) : (
                <span className="text-error-600 font-medium">Out of Stock</span>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <div className="mt-6">
                <h3 className="text-sm font-medium text-secondary-700 mb-2">Description</h3>
                <p className="text-secondary-600 leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Tags */}
            {product.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {product.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-secondary-100 text-secondary-600 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <div className="flex items-center border border-secondary-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 hover:bg-secondary-50 transition-colors"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 py-3 font-medium min-w-[3rem] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                  className="px-4 py-3 hover:bg-secondary-50 transition-colors"
                  disabled={quantity >= product.quantity}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <Button
                onClick={handleAddToCart}
                disabled={isAdding || product.quantity === 0}
                size="lg"
                className="flex-1"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                {isAdding ? 'Added!' : product.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
              </Button>

              <Button variant="outline" size="lg" className="sm:w-auto">
                <Heart className="w-5 h-5" />
              </Button>

              <Button variant="outline" size="lg" className="sm:w-auto">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>

            {/* Product Details */}
            <div className="mt-8 border-t border-secondary-200 pt-8">
              <h3 className="text-sm font-medium text-secondary-700 mb-4">Product Details</h3>
              <dl className="grid grid-cols-2 gap-4 text-sm">
                {product.sku && (
                  <>
                    <dt className="text-secondary-500">SKU</dt>
                    <dd className="text-secondary-900 font-medium">{product.sku}</dd>
                  </>
                )}
                <dt className="text-secondary-500">Availability</dt>
                <dd className="text-secondary-900 font-medium">
                  {product.quantity > 0 ? `${product.quantity} in stock` : 'Out of stock'}
                </dd>
              </dl>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-secondary-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
