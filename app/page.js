import List from '../list';
import { getPosts } from '../lib';

export default async function Home() {
  return <List posts={await getPosts()} />;
}
