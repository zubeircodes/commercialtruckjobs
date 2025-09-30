import BlogCard from '../BlogCard';

export default function BlogCardExample() {
  const sampleArticle = {
    slug: 'how-to-get-cdl-license-complete-guide-2025',
    title: 'How to Get Your CDL License: Complete Guide for 2025',
    description: 'Everything you need to know about getting your Commercial Drivers License in 2025.',
    publishedDate: '2025-01-10',
    image: 'cdl-training'
  };

  return <BlogCard article={sampleArticle} />;
}
