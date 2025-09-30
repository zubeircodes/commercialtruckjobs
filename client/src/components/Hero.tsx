import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, MapPin } from 'lucide-react';
import heroImage from '@assets/generated_images/Highway_truck_hero_image_385a2039.png';

export default function Hero() {
  const [, setLocation] = useLocation();
  const [searchLocation, setSearchLocation] = useState('');
  const [jobType, setJobType] = useState('');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchLocation) params.set('location', searchLocation);
    if (jobType) params.set('type', jobType);
    setLocation(`/jobs?${params.toString()}`);
  };

  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" data-testid="text-hero-title">
          Find Your Next CDL Driving Career
        </h1>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Connect with top trucking companies offering competitive pay, great benefits, and the home time you deserve.
        </p>

        <div className="bg-white/95 backdrop-blur p-6 rounded-lg shadow-xl max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Location (e.g., Chicago, IL)"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="pl-10"
                data-testid="input-search-location"
              />
            </div>
            <div className="flex-1">
              <Select value={jobType} onValueChange={setJobType}>
                <SelectTrigger data-testid="select-job-type">
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Local">Local</SelectItem>
                  <SelectItem value="Regional">Regional</SelectItem>
                  <SelectItem value="OTR">OTR</SelectItem>
                  <SelectItem value="Owner Operator">Owner Operator</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button size="lg" onClick={handleSearch} data-testid="button-search-jobs">
              <Search className="h-5 w-5 mr-2" />
              Search Jobs
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
