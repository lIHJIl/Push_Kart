import Breadcrumb from '@/components/ui/Breadcrumb';
import FilterSidebar from '@/components/products/FilterSidebar';
import ProductGrid from '@/components/products/ProductGrid';
import Pagination from '@/components/products/Pagination';
import products from '@/data/products.json';
import categories from '@/data/categories.json';

export const metadata = {
  title: 'All Products — PushKart',
  description: 'Browse our full collection of products across electronics, clothing, home & kitchen, toys, beauty, and grocery.',
};

const PRODUCTS_PER_PAGE = 6;

export default function ProductsPage() {
  const displayProducts = products.slice(0, PRODUCTS_PER_PAGE);
  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);

  return (
    <div className="products-page">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Products' },
        ]}
      />

      <div className="products-layout">
        <FilterSidebar categories={categories} />

        <div className="products-main">
          <ProductGrid
            products={displayProducts}
            totalCount={products.length}
            categoryName="All Products"
          />
          <Pagination currentPage={1} totalPages={totalPages} />
        </div>
      </div>
    </div>
  );
}
