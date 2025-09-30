import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';

interface JobFiltersProps {
  selectedTypes: string[];
  onTypeChange: (types: string[]) => void;
  selectedState: string;
  onStateChange: (state: string) => void;
  payRange: number[];
  onPayRangeChange: (range: number[]) => void;
  onClearFilters: () => void;
}

const jobTypes = ['Local', 'Regional', 'OTR', 'Owner Operator'];

const states = [
  'All States', 'AL', 'AZ', 'CA', 'CO', 'FL', 'GA', 'IL', 'IN', 'LA', 
  'MI', 'MN', 'MO', 'NC', 'NE', 'OH', 'OK', 'OR', 'PA', 'SD', 'TN', 'TX', 'WI'
];

export default function JobFilters({
  selectedTypes,
  onTypeChange,
  selectedState,
  onStateChange,
  payRange,
  onPayRangeChange,
  onClearFilters,
}: JobFiltersProps) {
  const handleTypeToggle = (type: string) => {
    if (selectedTypes.includes(type)) {
      onTypeChange(selectedTypes.filter(t => t !== type));
    } else {
      onTypeChange([...selectedTypes, type]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">Filters</h3>
        <Button variant="ghost" size="sm" onClick={onClearFilters} data-testid="button-clear-filters">
          Clear All
        </Button>
      </div>

      <div>
        <Label className="text-base mb-3 block">Job Type</Label>
        <div className="space-y-3">
          {jobTypes.map((type) => (
            <div key={type} className="flex items-center gap-2">
              <Checkbox
                id={`type-${type}`}
                checked={selectedTypes.includes(type)}
                onCheckedChange={() => handleTypeToggle(type)}
                data-testid={`checkbox-type-${type.toLowerCase().replace(/\s+/g, '-')}`}
              />
              <label
                htmlFor={`type-${type}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {type}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Label className="text-base mb-3 block">Location</Label>
        <Select value={selectedState} onValueChange={onStateChange}>
          <SelectTrigger data-testid="select-state">
            <SelectValue placeholder="Select state" />
          </SelectTrigger>
          <SelectContent>
            {states.map((state) => (
              <SelectItem key={state} value={state}>
                {state}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="text-base mb-3 block">
          Pay Range: ${payRange[0]}k - ${payRange[1]}k/year
        </Label>
        <Slider
          min={50}
          max={90}
          step={5}
          value={payRange}
          onValueChange={onPayRangeChange}
          className="mt-2"
          data-testid="slider-pay-range"
        />
      </div>
    </div>
  );
}
