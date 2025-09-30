import { Link } from 'wouter';
import { Truck, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Truck className="h-8 w-8 text-primary" />
              <span className="font-bold text-xl text-white">Commercial Truck Jobs</span>
            </div>
            <p className="text-sm mb-4">
              Connecting CDL drivers with top trucking companies across America since 2020.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4" />
                <span>(555) 123-4567</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Job Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/jobs?type=Local" className="hover:text-primary transition-colors">Local Driving Jobs</Link></li>
              <li><Link href="/jobs?type=Regional" className="hover:text-primary transition-colors">Regional Positions</Link></li>
              <li><Link href="/jobs?type=OTR" className="hover:text-primary transition-colors">OTR Opportunities</Link></li>
              <li><Link href="/jobs?type=Owner%20Operator" className="hover:text-primary transition-colors">Owner Operator</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/blog/how-to-get-cdl-license-complete-guide-2025" className="hover:text-primary transition-colors">CDL License Guide</Link></li>
              <li><Link href="/blog/truck-driver-salary-guide-by-state" className="hover:text-primary transition-colors">Salary Information</Link></li>
              <li><Link href="/blog/local-vs-otr-trucking-career-path" className="hover:text-primary transition-colors">Career Path Guide</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">For Employers</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/post-job" className="hover:text-primary transition-colors">Post a Job</Link></li>
              <li><Link href="/about#contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
            <div className="mt-6">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4" />
                <a href="mailto:jobs@commercialtruckjobs.com" className="hover:text-primary transition-colors">
                  jobs@commercialtruckjobs.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {currentYear} Commercial Truck Jobs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
