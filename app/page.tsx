import client from '../tina/__generated__/client';
import HomeClient from '../components/HomeClient';
export const dynamic = 'force-static';
export default async function Home() {
 const [home, settings] = await Promise.all([
  client.queries.home({relativePath:'home.json'}),
  client.queries.settings({relativePath:'global.json'}),
 ]);
 return <HomeClient home={home} settings={settings}/>;
}
