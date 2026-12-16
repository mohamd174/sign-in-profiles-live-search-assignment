import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="empty-state not-found">
      <p className="eyebrow">404 error</p>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist or may have moved.</p>
      <Link className="primary-link-button" to="/communities">
        Go to communities
      </Link>
    </section>
  );
}
