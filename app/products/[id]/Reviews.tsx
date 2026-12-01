"use client";

import { getReviews } from "../../data/products";

// Heavy, below-the-fold panel. Loaded on demand with next/dynamic.
export default function Reviews({ productId }: { productId: string }) {
  const reviews = getReviews(productId);
  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <h2 id="reviews-title">Customer reviews</h2>
      <ul className="review-list">
        {reviews.map((r, i) => (
          <li key={i}>
            <div className="review-head">
              <strong>{r.author}</strong>
              <span>{"★".repeat(r.rating)}</span>
            </div>
            <p className="review-text">{r.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}