import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import JobCard from './JobCard';
import { jobs } from '@shared/mockData';

export default function FeaturedJobs() {
  const featuredJobs = jobs.slice(0, 6);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Featured Opportunities</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse our hand-picked selection of top trucking jobs from leading carriers across the country.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/jobs">
            <Button size="lg" variant="outline" data-testid="button-view-all-jobs">
              View All Jobs
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
