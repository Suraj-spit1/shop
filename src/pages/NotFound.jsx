import { Link } from "react-router-dom";

export default function NotFound() {
  return <section className="section empty-state not-found"><p className="error-code">404</p><h1>Page not found</h1><p>Sorry, we couldn't find the page you're looking for.</p><Link to="/" className="button">Go to home</Link></section>;
}
