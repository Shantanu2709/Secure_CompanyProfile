import { useState } from 'react';
import { Clock, ChevronRight, X } from 'lucide-react';
import type { LearningPath, LearningModule } from '../lib/supabase';
import { supabase } from '../lib/supabase';
import LearningPathModal from './LearningPathModal';

interface LearningPathsSectionProps {
  learningPaths: LearningPath[];
}

const colorMap: Record<string, string> = {
  blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 border-blue-200',
  orange: 'from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 border-orange-200',
  green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 border-green-200',
  purple: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 border-purple-200',
  teal: 'from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 border-teal-200',
};

const difficultyColors: Record<string, string> = {
  Beginner: 'bg-green-100 text-green-700',
  Intermediate: 'bg-blue-100 text-blue-700',
  Advanced: 'bg-red-100 text-red-700',
};

export default function LearningPathsSection({ learningPaths }: LearningPathsSectionProps) {
  const [selectedPath, setSelectedPath] = useState<LearningPath | null>(null);
  const [modules, setModules] = useState<LearningModule[]>([]);
  const [loadingModules, setLoadingModules] = useState(false);

  const handlePathClick = async (path: LearningPath) => {
    setSelectedPath(path);
    setLoadingModules(true);

    const { data } = await supabase
      .from('learning_modules')
      .select('*')
      .eq('learning_path_id', path.id)
      .order('order_index');

    if (data) {
      setModules(data);
    }
    setLoadingModules(false);
  };

  return (
    <section id="learning-paths" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Comprehensive Learning Paths
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Industry-recognized certification paths designed to advance your career
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {learningPaths.map((path) => (
            <div
              key={path.id}
              className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
              onClick={() => handlePathClick(path)}
            >
              <div className={`bg-gradient-to-r ${colorMap[path.color] || colorMap.blue} p-6`}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyColors[path.difficulty_level] || difficultyColors.Intermediate}`}>
                    {path.difficulty_level}
                  </div>
                  <div className="flex items-center space-x-1 text-white text-sm">
                    <Clock className="h-4 w-4" />
                    <span>{path.estimated_hours}h</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:scale-105 transition-transform">
                  {path.title}
                </h3>
              </div>

              <div className="p-6">
                <div className="mb-4 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  {path.category}
                </div>
                <p className="text-slate-600 mb-6 line-clamp-3">
                  {path.description}
                </p>
                <button className="flex items-center space-x-2 text-blue-600 font-semibold group-hover:translate-x-2 transition-transform">
                  <span>View Details</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedPath && (
        <LearningPathModal
          path={selectedPath}
          modules={modules}
          loading={loadingModules}
          onClose={() => setSelectedPath(null)}
        />
      )}
    </section>
  );
}
