import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Image from "next/image";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => <p className="reviews-loading">Loading reviews…</p>,
});

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Product not found | ShipYard" };

  return {
    title: `${product.name} | ShipYard`,
    description: product.tagline,
  };
}

async function ProductContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <article className="detail">
        <div>
          <Image
            src={product.image}
            alt={product.name}
            width={600}
            height={450}
            priority
            className="detail-img"
          />
        </div>

        <div className="detail-body">
          <span className="card-category">{product.category}</span>

          <h1 className="detail-name">{product.name}</h1>

          <p className="detail-tagline">{product.tagline}</p>

          <span className="detail-price">${product.price}</span>

          <p className="detail-desc">{product.description}</p>

          <h2 className="detail-specs-title">Specs</h2>

          <ul className="detail-specs">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </div>
      </article>

      <Reviews productId={product.id} />
    </>
  );
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="container">
      <Link href="/" className="back-link">
        ← Back to catalog
      </Link>

      <Suspense fallback={<p>Loading product…</p>}>
        <ProductContent params={params} />
      </Suspense>
    </main>
  );
}