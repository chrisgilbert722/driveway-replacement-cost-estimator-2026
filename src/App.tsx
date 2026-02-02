import { useState } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultsPanel } from './components/ResultsPanel';
import { AdContainer } from './components/AdContainer';
import { BreakdownTable } from './components/BreakdownTable';
import { SEOText } from './components/SEOText';
import { Footer } from './components/Footer';
import { calculateDrivewayCost } from './logic/drivewayCalculations';
import type { DrivewayInput } from './logic/drivewayCalculations';

function App() {
  const [values, setValues] = useState<DrivewayInput>({
    length: 40,
    width: 12,
    materialType: 'concrete',
    thickness: 'standard',
    oldRemoval: true,
    drainageNeeded: false,
    reinforcement: 'none'
  });

  const handleChange = (field: keyof DrivewayInput, value: string | number | boolean) => {
    setValues(prev => ({ ...prev, [field]: value }));
  };

  const result = calculateDrivewayCost(values);

  return (
    <>
      <main style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <Header />
        <InputCard values={values} onChange={handleChange} />
        <ResultsPanel result={result} material={values.materialType} />
        <AdContainer slotId="native-slot-placeholder" sticky={false} />
        <BreakdownTable result={result} />
        <SEOText />
        <Footer />
        <AdContainer slotId="sticky-footer-placeholder" sticky={true} />
      </main>
    </>
  );
}

export default App;
