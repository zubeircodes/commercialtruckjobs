import { Briefcase, Building2, DollarSign, TrendingUp } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      icon: Briefcase,
      value: '500+',
      label: 'Active Jobs',
    },
    {
      icon: Building2,
      value: '200+',
      label: 'Trucking Companies',
    },
    {
      icon: DollarSign,
      value: '$72k',
      label: 'Average Salary',
    },
    {
      icon: TrendingUp,
      value: '1,200+',
      label: 'Drivers Hired',
    },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center" data-testid={`stat-${index}`}>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl font-bold mb-2" data-testid={`stat-value-${index}`}>{stat.value}</div>
              <div className="text-muted-foreground" data-testid={`stat-label-${index}`}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
