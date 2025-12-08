import { SQLiteProvider } from 'expo-sqlite';
import Content from './components/Content';
import { getDb } from './persistence/db';

export default function App() {
  return (
    <SQLiteProvider
      databaseName='ShopList.db'
      onInit={getDb}>
      <Content/>
    </SQLiteProvider>
  );
}
