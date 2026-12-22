import List from '../../../list';
import { getPosts } from '../../../lib';

export const dynamicParams = false;
export async function generateStaticParams() {
  return [...new Set(['글', ...(await getPosts()).map(p => p.category)])].map(name => ({ name }));
}

export default async function Category({ params }) {
  const name = decodeURIComponent((await params).name);
  return <List posts={(await getPosts()).filter(p => p.category === name)} />;
}
