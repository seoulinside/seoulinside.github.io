
import './globals.css';
import Link from 'next/link';
import { getPosts } from '../lib';

export const metadata = { title: 'Seoul Inside' };

export default async function Layout({ children }) {
  const categories = [...new Set((await getPosts()).map(p => p.category))];
  return (
    <html lang="ko"><body>
      <header>
        <Link className="logo" href="/">Seoul Inside</Link>
        <nav>{categories.map(c => <Link key={c} href={`/category/${c}/`}>{c}</Link>)}</nav>
      </header>
      <main>{children}</main>
    </body></html>
  );
}
