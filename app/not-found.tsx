import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container">
      <div className="not-found">
        <h1>404</h1>
        <h2>Product not found</h2>
        <p>
          Sorry, the product you're looking for doesn't exist.
        </p>
        <Link href="/" className="back-link">
          Return to catalog →
        </Link>
      </div>
    </main>
  );
}