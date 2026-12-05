import { useMemo } from 'react';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { RotateCw } from 'lucide-react';
import ProductCard from './ProductCard';
import { useZustandApi } from './Zustand/ZustandApi';

type DummyProduct = {
  id: number;
  title: string;
  category: string;
  price: number;
  rating?: number;
  reviews?: unknown[];
  availabilityStatus?: string;
  thumbnail?: string;
  images?: string[];
};

async function getProducts(): Promise<DummyProduct[]> {
  const response = await axios.get<{ products?: DummyProduct[] }>('https://dummyjson.com/products?limit=24');
  return Array.isArray(response.data?.products) ? response.data.products : [];
}

export default function ProductsApi({ search = '', favoritesOnly = false }) {
  const { data: apiProducts = [], isLoading, isError, error, refetch } = useQuery({
    queryKey: ['dummyjson-products'],
    queryFn: getProducts,
    staleTime: 1000 * 60 * 5,
  });
  const favorites = useZustandApi((state) => state.favorites);
  const toggleFavorite = useZustandApi((state) => state.toggleFavorite);
  const addToCart = useZustandApi((state) => state.addToCart);

  const products = useMemo(() => apiProducts.map((item) => ({
    id: 'api-' + item.id,
    name: item.title,
    category: item.category,
    categoryLabel: item.category.replaceAll('-', ' '),
    price: item.price,
    currency: 'USD',
    rating: Number(item.rating || 0).toFixed(1),
    reviews: Array.isArray(item.reviews) ? item.reviews.length : 0,
    badge: item.availabilityStatus === 'Low Stock' ? 'Low stock' : undefined,
    image: item.thumbnail || item.images?.[0] || '',
    alt: item.title,
  })), [apiProducts]);

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('en');
    return products.filter((product) => {
      const matchesSearch = !query || (product.name + ' ' + product.categoryLabel).toLocaleLowerCase('en').includes(query);
      const matchesFavorite = !favoritesOnly || favorites.includes(product.id);
      return matchesSearch && matchesFavorite;
    });
  }, [favorites, favoritesOnly, products, search]);

  return (
    <section className="products-section api-products-section" id="products">
      <div className="section-heading">
        <div><span className="eyebrow">LIVE PRODUCT API</span><h2>Products</h2></div>
        <p>{isLoading ? 'Loading products...' : visibleProducts.length + ' products loaded from the API'}</p>
      </div>
      {isLoading ? (
        <div className="users-message" role="status">Loading products...</div>
      ) : isError ? (
        <div className="users-message users-error" role="alert">
          <span>{error.message || 'We could not load the products. Please try again.'}</span>
          <button className="button button-outline" type="button" onClick={() => void refetch()}><RotateCw size={15} /> Try again</button>
        </div>
      ) : visibleProducts.length ? (
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              favorite={favorites.includes(product.id)}
              onFavorite={toggleFavorite}
              onAdd={addToCart}
            />
          ))}
        </div>
      ) : (
        <div className="empty-products"><b>No products found</b><p>Try another search or choose a different favorite filter.</p></div>
      )}
    </section>
  );
}
