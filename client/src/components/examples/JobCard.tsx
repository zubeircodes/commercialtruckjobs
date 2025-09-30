import JobCard from '../JobCard';

export default function JobCardExample() {
  const sampleJob = {
    id: '1',
    title: 'CDL-A Regional Driver',
    company: 'Midwest Transport Co',
    location: 'Chicago',
    state: 'IL',
    type: 'Regional' as const,
    payMin: 65000,
    payMax: 75000,
    description: 'Join our team of professional drivers serving the Midwest region.',
    requirements: ['Valid CDL-A license', 'Minimum 2 years experience'],
    benefits: ['Health insurance', 'Dental and vision', '401(k) matching'],
    homeTime: 'Home weekends',
    milesPerWeek: '2,000-2,500',
    postedDate: '2025-01-15'
  };

  return <JobCard job={sampleJob} />;
}
