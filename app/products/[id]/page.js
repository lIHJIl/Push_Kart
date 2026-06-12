import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import ImageGallery from '@/components/product-detail/ImageGallery';
import ProductInfo from '@/components/product-detail/ProductInfo';
import DeliveryCheck from '@/components/product-detail/DeliveryCheck';
import Specifications from '@/components/product-detail/Specifications';
import RelatedProducts from '@/components/product-detail/RelatedProducts';
import products from '@/data/products.json';

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) return { title: 'Product Not Found — PushKart' };
  return {
    title: `${product.name} — PushKart`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  // Get related products from same category, excluding current
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="product-detail-page fade-in-up">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: product.category, href: '/products' },
          { label: product.subcategory },
        ]}
      />

      <div className="product-detail-layout">
        <div className="product-detail-left">
          <ImageGallery images={product.images} productName={product.name} />
        </div>

        <div className="product-detail-right">
          <ProductInfo product={product} />
          <DeliveryCheck />
          <Specifications specs={product.specs} description={product.description} />
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <RelatedProducts products={relatedProducts} />
      )}
    </div>
  );
}
