import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'wouter';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import JobCard from '@/components/JobCard';
import JobFilters from '@/components/JobFilters';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { jobs } from '@shared/mockData';

export default function JobsPage() {
  const [location] = useLocation();
  const params = new URLSearchParams(location.split('?')[1]);
  
  const [searchQuery, setSearchQuery] = useState(params.get('location') || '');
  const [selectedTypes, setSelectedTypes] = useState<string[]>(
    params.get('type') ? [params.get('type')!] : []
  );
  const [selectedState, setSelectedState] = useState('All States');
  const [payRange, setPayRange] = useState([50, 90]);
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 20;

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch = searchQuery === '' || 
        job.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesType = selectedTypes.length === 0 || selectedTypes.includes(job.type);
      const matchesState = selectedState === 'All States' || job.state === selectedState;
      const matchesPay = job.payMin >= payRange[0] * 1000 && job.payMax <= payRange[1] * 1000;

      return matchesSearch && matchesType && matchesState && matchesPay;
    });
  }, [searchQuery, selectedTypes, selectedState, payRange]);

  const paginatedJobs = useMemo(() => {
    const startIndex = (currentPage - 1) * jobsPerPage;
    return filteredJobs.slice(startIndex, startIndex + jobsPerPage);
  }, [filteredJobs, currentPage]);

  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const handleClearFilters = () => {
    setSelectedTypes([]);
    setSelectedState('All States');
    setPayRange([50, 90]);
    setSearchQuery('');
    setCurrentPage(1);
  };

  return (
    <>
      <Helmet>
        <title>Browse Trucking Jobs - Commercial Truck Jobs</title>
        <meta name="description" content="Browse hundreds of CDL trucking jobs. Filter by location, job type, and pay range to find your perfect driving position." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-4">Browse Trucking Jobs</h1>
              <div className="relative max-w-2xl">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search by location, company, or job title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-jobs"
                />
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
              <aside className="lg:w-64 flex-shrink-0">
                <div className="bg-card p-6 rounded-lg border border-card-border sticky top-24">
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
              </aside>

              <div className="flex-1">
                <div className="mb-6">
                  <p className="text-muted-foreground" data-testid="text-results-count">
                    Showing {paginatedJobs.length} of {filteredJobs.length} jobs
                  </p>
                </div>

                {paginatedJobs.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-xl text-muted-foreground">No jobs found matching your criteria.</p>
                    <Button variant="outline" onClick={handleClearFilters} className="mt-4">
                      Clear Filters
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      {paginatedJobs.map((job) => (
                        <JobCard key={job.id} job={job} />
                      ))}
                    </div>

                    {totalPages > 1 && (
                      <div className="flex justify-center gap-2">
                        <Button
                          variant="outline"
                          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                          disabled={currentPage === 1}
                          data-testid="button-prev-page"
                        >
                          Previous
                        </Button>
                        <div className="flex items-center gap-2">
                          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                            let pageNum = i + 1;
                            if (totalPages > 5 && currentPage > 3) {
                              pageNum = currentPage - 2 + i;
                              if (pageNum > totalPages) pageNum = totalPages - (4 - i);
                            }
                            return (
                              <Button
                                key={pageNum}
                                variant={currentPage === pageNum ? 'default' : 'outline'}
                                onClick={() => setCurrentPage(pageNum)}
                                data-testid={`button-page-${pageNum}`}
                              >
                                {pageNum}
                              </Button>
                            );
                          })}
                        </div>
                        <Button
                          variant="outline"
                          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                          disabled={currentPage === totalPages}
                          data-testid="button-next-page"
                        >
                          Next
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
