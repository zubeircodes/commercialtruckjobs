import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import FeaturedJobs from '@/components/FeaturedJobs';
import BlogCard from '@/components/BlogCard';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { Briefcase, TrendingUp, Shield } from 'lucide-react';
import { blogArticles } from '@shared/mockData';

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Commercial Truck Jobs - Find Your Next CDL Driving Career</title>
        <meta name="description" content="Find your next CDL driving career with Commercial Truck Jobs. Browse 500+ active trucking jobs from top employers across the US." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Hero />
          <Stats />
          <FeaturedJobs />

          <section className="py-16 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">Why Choose Us?</h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  We connect professional drivers with the best opportunities in the industry.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Briefcase className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Verified Jobs</h3>
                  <p className="text-muted-foreground">
                    All positions are verified with legitimate trucking companies. No scams or fake listings.
                  </p>
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <TrendingUp className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Top Pay</h3>
                  <p className="text-muted-foreground">
                    Find positions offering competitive wages, sign-on bonuses, and excellent benefits packages.
                  </p>
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Trusted by 200+ Companies</h3>
                  <p className="text-muted-foreground">
                    Leading carriers and independent operators trust us to find their next great drivers.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">Latest Resources</h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Expert advice and industry insights to help advance your trucking career.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {blogArticles.map((article) => (
                  <BlogCard key={article.id} article={article} />
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 bg-muted/30">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-4xl font-bold mb-4">For Employers</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Find qualified CDL drivers for your fleet. Post your job opening and connect with thousands of professional drivers.
              </p>
              <Link href="/post-job">
                <Button size="lg" data-testid="button-post-job-cta">
                  Post a Job Opening
                </Button>
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
