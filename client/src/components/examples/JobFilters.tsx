import { useState } from 'react';
import JobFilters from '../JobFilters';

export default function JobFiltersExample() {
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['Local']);
  const [selectedState, setSelectedState] = useState('All States');
  const [payRange, setPayRange] = useState([50, 90]);

  const handleClearFilters = () => {
    setSelectedTypes([]);
    setSelectedState('All States');
    setPayRange([50, 90]);
  };

  return (
    <div className="max-w-xs p-4 border rounded-lg">
      <JobFilters
        selectedTypes={selectedTypes}
        onTypeChange={setSelectedTypes}
        selectedState={selectedState}
        onStateChange={setSelectedState}
        payRange={payRange}
        onPayRangeChange={setPayRange}
        onClearFilters={handleClearFilters}
      />
    </div>
  );
}
