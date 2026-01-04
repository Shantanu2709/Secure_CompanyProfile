import { X, Clock, BookOpen, CheckCircle2 } from 'lucide-react';
import type { LearningPath, LearningModule } from '../lib/supabase';
import { useState } from 'react';

interface LearningPathModalProps {
  path: LearningPath;
  modules: LearningModule[];
  loading: boolean;
  onClose: () => void;
}

export default function LearningPathModal({ path, modules, loading, onClose }: LearningPathModalProps) {
  const [selectedModule, setSelectedModule] = useState<LearningModule | null>(null);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="text-sm font-semibold text-blue-100 mb-2">{path.category}</div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">{path.title}</h2>
              <div className="flex items-center space-x-4 text-sm text-blue-100">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{path.estimated_hours} hours</span>
                </div>
                <div className="px-2 py-1 bg-white/20 rounded">
                  {path.difficulty_level}
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <p className="text-blue-50 leading-relaxed">{path.description}</p>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-200px)]">
          {loading ? (
            <div className="p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-slate-600">Loading modules...</p>
            </div>
          ) : (
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Course Curriculum</h3>
                <p className="text-slate-600">
                  {modules.length} comprehensive modules covering all aspects of {path.title}
                </p>
              </div>

              <div className="space-y-4">
                {modules.map((module, index) => (
                  <div
                    key={module.id}
                    className="bg-slate-50 rounded-xl border-2 border-slate-200 overflow-hidden hover:border-blue-300 transition-all cursor-pointer"
                    onClick={() => setSelectedModule(selectedModule?.id === module.id ? null : module)}
                  >
                    <div className="p-4 flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="text-lg font-bold text-slate-900">{module.title}</h4>
                          <div className="flex items-center space-x-1 text-sm text-slate-500">
                            <Clock className="h-4 w-4" />
                            <span>{module.estimated_hours}h</span>
                          </div>
                        </div>
                        <p className="text-slate-600">{module.description}</p>

                        {selectedModule?.id === module.id && (
                          <div className="mt-4 p-4 bg-white rounded-lg border border-slate-200">
                            <div className="prose prose-slate max-w-none">
                              <div
                                className="text-slate-700 leading-relaxed whitespace-pre-wrap"
                                dangerouslySetInnerHTML={{ __html: module.content.replace(/\n/g, '<br/>') }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                      <BookOpen className={`h-5 w-5 ${selectedModule?.id === module.id ? 'text-blue-600' : 'text-slate-400'}`} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
                <h4 className="text-lg font-bold text-slate-900 mb-3">Ready to Start Learning?</h4>
                <p className="text-slate-600 mb-4">
                  This learning path includes video lectures, hands-on labs, practice exams, and certification preparation materials.
                </p>
                <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center space-x-2">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Enroll Now</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
