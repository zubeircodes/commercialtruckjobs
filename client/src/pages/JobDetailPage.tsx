import { useRoute, Link } from 'wouter';
import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import JobCard from '@/components/JobCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, DollarSign, Home, TrendingUp, ArrowLeft, Mail } from 'lucide-react';
import { jobs } from '@shared/mockData';

export default function JobDetailPage() {
  const [, params] = useRoute('/jobs/:id');
  const job = jobs.find(j => j.id === params?.id);

  if (!job) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Job Not Found</h1>
            <Link href="/jobs">
              <Button>Browse All Jobs</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedJobs = jobs
    .filter(j => j.id !== job.id && (j.type === job.type || j.state === job.state))
    .slice(0, 3);

  const formatPay = (min: number, max: number) => {
    return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
  };

  const typeColors = {
    Local: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    Regional: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    OTR: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    'Owner Operator': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  };

  return (
    <>
      <Helmet>
        <title>{job.title} at {job.company} - Commercial Truck Jobs</title>
        <meta name="description" content={job.description} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "JobPosting",
            "title": job.title,
            "description": job.description,
            "hiringOrganization": {
              "@type": "Organization",
              "name": job.company
            },
            "jobLocation": {
              "@type": "Place",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": job.location,
                "addressRegion": job.state
              }
            },
            "baseSalary": {
              "@type": "MonetaryAmount",
              "currency": "USD",
              "value": {
                "@type": "QuantitativeValue",
                "minValue": job.payMin,
                "maxValue": job.payMax,
                "unitText": "YEAR"
              }
            },
            "employmentType": job.type === 'Local' ? 'FULL_TIME' : 'CONTRACTOR',
            "datePosted": job.postedDate
          })}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 bg-muted/30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link href="/jobs">
              <Button variant="ghost" className="mb-6" data-testid="button-back">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Jobs
              </Button>
            </Link>

            <div className="bg-card p-8 rounded-lg border border-card-border mb-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h1 className="text-4xl font-bold mb-2" data-testid="text-job-title">{job.title}</h1>
                  <p className="text-xl text-muted-foreground font-medium" data-testid="text-company">{job.company}</p>
                </div>
                <Badge className={typeColors[job.type]} data-testid="badge-type">
                  {job.type}
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-5 w-5" />
                  <span>{job.location}, {job.state}</span>
                </div>
                <div className="flex items-center gap-2 text-xl font-bold text-primary">
                  <DollarSign className="h-6 w-6" />
                  <span>{formatPay(job.payMin, job.payMax)}/year</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Home className="h-5 w-5" />
                  <span>{job.homeTime}</span>
                </div>
                {job.milesPerWeek && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <TrendingUp className="h-5 w-5" />
                    <span>{job.milesPerWeek} miles/week</span>
                  </div>
                )}
              </div>

              <a href={`mailto:jobs@commercialtruckjobs.com?subject=Application for ${job.title} at ${job.company}`}>
                <Button size="lg" className="w-full md:w-auto" data-testid="button-apply">
                  <Mail className="h-5 w-5 mr-2" />
                  Apply Now
                </Button>
              </a>
            </div>

            <div className="bg-card p-8 rounded-lg border border-card-border mb-8">
              <h2 className="text-2xl font-bold mb-4">Job Description</h2>
              <p className="text-muted-foreground leading-relaxed">{job.description}</p>
            </div>

            <div className="bg-card p-8 rounded-lg border border-card-border mb-8">
              <h2 className="text-2xl font-bold mb-4">Requirements</h2>
              <ul className="space-y-2">
                {job.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span className="text-muted-foreground">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card p-8 rounded-lg border border-card-border mb-8">
              <h2 className="text-2xl font-bold mb-4">Benefits</h2>
              <ul className="space-y-2">
                {job.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {relatedJobs.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Related Jobs</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedJobs.map((relatedJob) => (
                    <JobCard key={relatedJob.id} job={relatedJob} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
