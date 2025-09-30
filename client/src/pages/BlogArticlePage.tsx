import { useRoute, Link } from 'wouter';
import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';
import { Button } from '@/components/ui/button';
import { Calendar, ArrowLeft } from 'lucide-react';
import { blogArticles } from '@shared/mockData';
import cdlImage from '@assets/generated_images/CDL_training_classroom_scene_8ce2288b.png';
import salaryImage from '@assets/generated_images/Truck_driver_with_tablet_2b58e6e4.png';
import comparisonImage from '@assets/generated_images/Local_vs_OTR_comparison_6edf4780.png';

const imageMap: Record<string, string> = {
  'cdl-training': cdlImage,
  'salary-tablet': salaryImage,
  'local-vs-otr': comparisonImage,
};

const articleContent: Record<string, { sections: { heading: string; content: string[] }[] }> = {
  'how-to-get-cdl-license-complete-guide-2025': {
    sections: [
      {
        heading: 'What is a CDL License?',
        content: [
          'A Commercial Driver\'s License (CDL) is required to operate large vehicles such as trucks, buses, and other commercial vehicles. The CDL is divided into three classes: Class A, Class B, and Class C, each allowing you to operate different types of commercial vehicles.',
          'Class A CDL is the most common for truck drivers, allowing you to operate combination vehicles with a gross combination weight rating (GCWR) of 26,001 pounds or more.'
        ]
      },
      {
        heading: 'Step 1: Meet the Basic Requirements',
        content: [
          'To obtain a CDL, you must be at least 18 years old for intrastate driving or 21 for interstate driving. You\'ll need a valid regular driver\'s license and must pass a Department of Transportation (DOT) physical examination.',
          'Additionally, you cannot have any disqualifying offenses on your driving record, such as DUI convictions or multiple serious traffic violations.'
        ]
      },
      {
        heading: 'Step 2: Get Your CDL Permit',
        content: [
          'Before you can take the CDL skills test, you must obtain a Commercial Learner\'s Permit (CLP). This involves passing written knowledge tests covering general knowledge, air brakes (if applicable), and combination vehicles.',
          'You can prepare for these tests by studying your state\'s CDL manual, which is available online or at your local DMV. Many drivers also use online practice tests to prepare.'
        ]
      },
      {
        heading: 'Step 3: Complete CDL Training',
        content: [
          'While not always required, attending a CDL training school is highly recommended. Professional training programs typically last 3-8 weeks and provide both classroom instruction and hands-on driving experience.',
          'Many trucking companies offer paid CDL training programs, where you can learn to drive while earning a salary. Upon completion, you\'ll be required to work for the company for a specified period.'
        ]
      },
      {
        heading: 'Step 4: Pass the CDL Skills Test',
        content: [
          'The CDL skills test consists of three parts: a pre-trip inspection, basic vehicle control, and an on-road driving test. You must demonstrate your ability to safely operate a commercial vehicle in various scenarios.',
          'The test typically lasts 60-90 minutes and must be taken in the same type of vehicle you plan to drive professionally.'
        ]
      },
      {
        heading: 'Costs and Timeline',
        content: [
          'The total cost of obtaining a CDL ranges from $3,000 to $7,000 if you attend a private training school. However, many companies offer free training with a work commitment.',
          'The entire process, from getting your permit to receiving your CDL, typically takes 3-8 weeks depending on the training program and your state\'s testing schedule.'
        ]
      }
    ]
  },
  'truck-driver-salary-guide-by-state': {
    sections: [
      {
        heading: 'National Salary Overview',
        content: [
          'According to recent industry data, the average truck driver salary in the United States is approximately $72,000 per year. However, this figure varies significantly based on experience, job type, location, and the company you work for.',
          'Entry-level drivers typically earn between $45,000 and $55,000 annually, while experienced drivers with specialized endorsements can earn $85,000 or more.'
        ]
      },
      {
        heading: 'Top Paying States for Truck Drivers',
        content: [
          'Alaska leads the nation with average truck driver salaries around $77,000 per year, followed by New York ($76,000) and Wyoming ($74,000). These states often pay more due to higher costs of living and challenging driving conditions.',
          'Other high-paying states include North Dakota, Massachusetts, and Nevada, where drivers can expect to earn between $72,000 and $75,000 annually.'
        ]
      },
      {
        heading: 'Regional Salary Differences',
        content: [
          'The Northeast and West Coast generally offer higher salaries due to higher costs of living and increased demand for drivers. Southern states tend to have lower average salaries but also lower costs of living.',
          'For example, California drivers average $73,000 annually, while drivers in states like Mississippi or Arkansas may average around $55,000-$60,000.'
        ]
      },
      {
        heading: 'Salary by Job Type',
        content: [
          'Local drivers typically earn $55,000-$70,000 per year with the benefit of being home every night. Regional drivers earn $65,000-$80,000 with home time on weekends.',
          'OTR (Over-the-Road) drivers often earn the most at $70,000-$90,000 annually but spend extended periods away from home. Owner-operators can earn $100,000+ but have higher expenses.'
        ]
      },
      {
        heading: 'Additional Income Factors',
        content: [
          'Many drivers increase their earnings through bonuses, including sign-on bonuses ($1,000-$10,000), safety bonuses, and performance incentives. Per diem allowances can add $10,000-$15,000 to annual income.',
          'Specialized endorsements like hazmat, tanker, or doubles/triples can increase your earning potential by $5,000-$15,000 per year.'
        ]
      }
    ]
  },
  'local-vs-otr-trucking-career-path': {
    sections: [
      {
        heading: 'Understanding the Difference',
        content: [
          'The choice between local and OTR (Over-the-Road) trucking is one of the most important decisions a CDL driver will make. Each path offers distinct advantages and challenges that can significantly impact your lifestyle and career.',
          'Local trucking typically involves daily routes within a specific region, allowing drivers to return home each night. OTR trucking involves long-haul routes across multiple states, often requiring drivers to be away from home for weeks at a time.'
        ]
      },
      {
        heading: 'Local Trucking: Pros and Cons',
        content: [
          'The biggest advantage of local trucking is home time - you\'ll be home every night, allowing you to maintain a normal family life and social schedule. Local routes also mean familiar roads and consistent schedules.',
          'However, local drivers often earn less than OTR drivers ($55,000-$70,000 vs $70,000-$90,000), may work irregular hours including nights and weekends, and typically do more physical work like loading and unloading.'
        ]
      },
      {
        heading: 'OTR Trucking: Pros and Cons',
        content: [
          'OTR drivers generally earn higher salaries and accumulate more miles, leading to better pay. You\'ll see different parts of the country and have fewer delivery stops, meaning less physical labor.',
          'The main drawback is time away from home - typically 2-3 weeks at a time. This can strain relationships and make it difficult to maintain a social life. Living in the truck full-time also takes adjustment.'
        ]
      },
      {
        heading: 'Which Path is Right for You?',
        content: [
          'Choose local trucking if you have family commitments, prefer routine and consistency, or want to be home daily. It\'s ideal for those who value work-life balance over maximum earning potential.',
          'OTR might be better if you\'re young and single, enjoy travel and adventure, want to maximize earnings, or are saving for a specific goal. It offers more freedom and typically better equipment.'
        ]
      },
      {
        heading: 'Making the Transition',
        content: [
          'Many drivers start with OTR to gain experience and build savings, then transition to local routes when family or lifestyle needs change. This progression is common and accepted in the industry.',
          'Some companies offer both local and regional positions, allowing you to try different types of routes before committing. Talk to other drivers about their experiences to help inform your decision.'
        ]
      }
    ]
  }
};

export default function BlogArticlePage() {
  const [, params] = useRoute('/blog/:slug');
  const article = blogArticles.find(a => a.slug === params?.slug);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Article Not Found</h1>
            <Link href="/">
              <Button>Back to Home</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const content = articleContent[article.slug];
  const relatedArticles = blogArticles.filter(a => a.id !== article.id);
  const imageSrc = imageMap[article.image] || cdlImage;

  return (
    <>
      <Helmet>
        <title>{article.title} - Commercial Truck Jobs</title>
        <meta name="description" content={article.description} />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          <article>
            <div className="aspect-video w-full overflow-hidden">
              <img
                src={imageSrc}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <Link href="/">
                <Button variant="ghost" className="mb-6">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>

              <div className="mb-8">
                <h1 className="text-5xl font-bold mb-4">{article.title}</h1>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(article.publishedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <span>•</span>
                  <span>{article.author}</span>
                </div>
              </div>

              <div className="prose prose-lg max-w-none">
                {content.sections.map((section, index) => (
                  <div key={index} className="mb-8">
                    <h2 className="text-3xl font-bold mb-4">{section.heading}</h2>
                    {section.content.map((paragraph, pIndex) => (
                      <p key={pIndex} className="text-muted-foreground leading-relaxed mb-4">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t">
                <div className="bg-primary/10 p-8 rounded-lg text-center">
                  <h3 className="text-2xl font-bold mb-4">Ready to Start Your Trucking Career?</h3>
                  <p className="text-muted-foreground mb-6">
                    Browse hundreds of CDL job opportunities from top carriers across the country.
                  </p>
                  <Link href="/jobs">
                    <Button size="lg">Browse CDL Jobs</Button>
                  </Link>
                </div>
              </div>

              {relatedArticles.length > 0 && (
                <div className="mt-16">
                  <h2 className="text-3xl font-bold mb-8">Related Articles</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {relatedArticles.slice(0, 2).map((relatedArticle) => (
                      <BlogCard key={relatedArticle.id} article={relatedArticle} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>
        </main>
        <Footer />
      </div>
    </>
  );
}
