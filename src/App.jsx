import { useState } from 'react';
import Landing from "./Landing";
import Catalog from './Catalog';

export default function App() {
  const [showCatalog, setShowCatalog] = useState(false);
  
  return (
    showCatalog
      ? <Catalog />
      : <Landing onStart={() => setShowCatalog(true)} />
  );
}