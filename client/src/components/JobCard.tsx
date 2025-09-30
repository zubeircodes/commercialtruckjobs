import { Link } from 'wouter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, DollarSign, Home, TrendingUp } from 'lucide-react';
import type { Job } from '@shared/mockData';

interface JobCardProps {
  job: Job;
}

const typeColors = {
  Local: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  Regional: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  OTR: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  'Owner Operator': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
};

export default function JobCard({ job }: JobCardProps) {
  const formatPay = (min: number, max: number) => {
    const formatNum = (num: number) => {
      if (num >= 1000) return `$${(num / 1000).toFixed(0)}k`;
      return `$${num}`;
    };
    return `${formatNum(min)} - ${formatNum(max)}`;
  };

  return (
    <Card className="p-6 hover-elevate transition-all duration-200" data-testid={`card-job-${job.id}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <Link href={`/jobs/${job.id}`}>
            <h3 className="font-semibold text-xl mb-1 hover:text-primary transition-colors" data-testid={`text-job-title-${job.id}`}>
              {job.title}
            </h3>
          </Link>
          <p className="text-muted-foreground font-medium" data-testid={`text-company-${job.id}`}>{job.company}</p>
        </div>
        <Badge className={typeColors[job.type]} data-testid={`badge-type-${job.id}`}>
          {job.type}
        </Badge>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{job.location}, {job.state}</span>
        </div>
        <div className="flex items-center gap-2 text-lg font-bold text-primary">
          <DollarSign className="h-5 w-5" />
          <span>{formatPay(job.payMin, job.payMax)}/year</span>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
        <div className="flex items-center gap-1">
          <Home className="h-4 w-4" />
          <span>{job.homeTime}</span>
        </div>
        {job.milesPerWeek && (
          <div className="flex items-center gap-1">
            <TrendingUp className="h-4 w-4" />
            <span>{job.milesPerWeek} mi/wk</span>
          </div>
        )}
      </div>

      <Link href={`/jobs/${job.id}`}>
        <span className="text-primary text-sm font-medium hover:underline" data-testid={`link-view-details-${job.id}`}>
          View Details →
        </span>
      </Link>
    </Card>
  );
}
