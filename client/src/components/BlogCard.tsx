import { Link } from 'wouter';
import { Card } from '@/components/ui/card';
import { Calendar } from 'lucide-react';
import cdlImage from '@assets/generated_images/CDL_training_classroom_scene_8ce2288b.png';
import salaryImage from '@assets/generated_images/Truck_driver_with_tablet_2b58e6e4.png';
import comparisonImage from '@assets/generated_images/Local_vs_OTR_comparison_6edf4780.png';

interface BlogCardProps {
  article: {
    slug: string;
    title: string;
    description: string;
    publishedDate: string;
    image: string;
  };
}

const imageMap: Record<string, string> = {
  'cdl-training': cdlImage,
  'salary-tablet': salaryImage,
  'local-vs-otr': comparisonImage,
};

export default function BlogCard({ article }: BlogCardProps) {
  const imageSrc = imageMap[article.image] || cdlImage;

  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-200">
      <Link href={`/blog/${article.slug}`}>
        <div className="aspect-video overflow-hidden">
          <img
            src={imageSrc}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      </Link>
      <div className="p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
          <Calendar className="h-4 w-4" />
          <span>{new Date(article.publishedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </div>
        <Link href={`/blog/${article.slug}`}>
          <h3 className="font-semibold text-xl mb-2 hover:text-primary transition-colors">
            {article.title}
          </h3>
        </Link>
        <p className="text-muted-foreground mb-4">{article.description}</p>
        <Link href={`/blog/${article.slug}`}>
          <span className="text-primary text-sm font-medium hover:underline">
            Read More →
          </span>
        </Link>
      </div>
    </Card>
  );
}
