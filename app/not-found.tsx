import Link from "next/link";
export default function NotFound(){return <section className="not-found container"><span>404</span><h1>Page not found</h1><p>The page you are looking for may have moved or does not exist.</p><Link href="/" className="btn btn-navy">Back to Home</Link></section>}
