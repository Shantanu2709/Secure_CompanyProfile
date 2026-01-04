import { Target, Eye, Building2, Calendar } from 'lucide-react';
import type { CompanyInfo } from '../lib/supabase';

interface CompanySectionProps {
  companyInfo: CompanyInfo | null;
}

export default function CompanySection({ companyInfo }: CompanySectionProps) {
  if (!companyInfo) return null;

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            About {companyInfo.name}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Building2 className="h-8 w-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-slate-900">Who We Are</h3>
            </div>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              {companyInfo.description}
            </p>
            <div className="flex items-center space-x-6 text-sm text-slate-500">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>Founded {companyInfo.founded_year}</span>
              </div>
              <div className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                {companyInfo.industry}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-100 hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-600 p-3 rounded-xl">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Our Mission</h4>
                  <p className="text-slate-600 leading-relaxed">{companyInfo.mission}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-blue-50 p-8 rounded-2xl border border-slate-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="bg-slate-700 p-3 rounded-xl">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Our Vision</h4>
                  <p className="text-slate-600 leading-relaxed">{companyInfo.vision}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-12 text-center text-white">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">
            Ready to Transform Your Career?
          </h3>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Join thousands of professionals who have advanced their careers through our comprehensive learning platform.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('learning-paths');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all"
          >
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
}
