import { ExternalLink, FileText, Video, BookOpen, Wrench, Filter } from 'lucide-react';
import { useState } from 'react';
import type { Resource } from '../lib/supabase';

interface ResourcesSectionProps {
  resources: Resource[];
}

const typeIcons: Record<string, React.ReactNode> = {
  article: <FileText className="h-5 w-5" />,
  video: <Video className="h-5 w-5" />,
  documentation: <BookOpen className="h-5 w-5" />,
  tool: <Wrench className="h-5 w-5" />,
};

const typeColors: Record<string, string> = {
  article: 'bg-blue-100 text-blue-700 border-blue-200',
  video: 'bg-red-100 text-red-700 border-red-200',
  documentation: 'bg-green-100 text-green-700 border-green-200',
  tool: 'bg-purple-100 text-purple-700 border-purple-200',
};

export default function ResourcesSection({ resources }: ResourcesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(resources.map((r) => r.category)))];
  const filteredResources = selectedCategory === 'All'
    ? resources
    : resources.filter((r) => r.category === selectedCategory);

  return (
    <section id="resources" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Learning Resources
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Curated collection of high-quality resources to support your learning journey
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full mt-4" />
        </div>

        <div className="flex items-center space-x-2 mb-8 overflow-x-auto pb-2">
          <Filter className="h-5 w-5 text-slate-400 flex-shrink-0" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredResources.map((resource) => (
            <a
              key={resource.id}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gradient-to-br from-slate-50 to-blue-50 p-6 rounded-xl border-2 border-slate-200 hover:border-blue-300 hover:shadow-xl transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg border-2 ${typeColors[resource.type] || typeColors.article}`}>
                  {typeIcons[resource.type] || typeIcons.article}
                </div>
                <ExternalLink className="h-5 w-5 text-slate-400 group-hover:text-blue-600 transition-colors" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {resource.title}
              </h3>

              <p className="text-slate-600 mb-4 line-clamp-2">
                {resource.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-slate-500">
                  {resource.category}
                </div>
                {resource.tags && resource.tags.length > 0 && (
                  <div className="flex items-center space-x-2">
                    {resource.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-white text-slate-600 text-xs rounded border border-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </a>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 text-lg">No resources found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
