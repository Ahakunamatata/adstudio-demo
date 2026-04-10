import { useEffect } from 'react';
import { LegacyShell } from './legacy/LegacyShell';
import { mountLegacyAdStudio } from './legacy/runtime';
import './legacy/styles.css';

export default function App() {
  useEffect(() => {
    mountLegacyAdStudio();
  }, []);

  return <LegacyShell />;
}
