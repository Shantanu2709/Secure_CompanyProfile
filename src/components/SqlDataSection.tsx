import { useState } from 'react';
import { Database, Plus, Code, Search, Calendar, User } from 'lucide-react';
import type { UserSqlData } from '../lib/supabase';
import { supabase } from '../lib/supabase';

interface SqlDataSectionProps {
  sqlData: UserSqlData[];
  onDataAdded: () => void;
}

export default function SqlDataSection({ sqlData, onDataAdded }: SqlDataSectionProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    sql_content: '',
    category: '',
    created_by: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const { error } = await supabase.from('user_sql_data').insert([
        {
          title: formData.title,
          description: formData.description,
          sql_content: formData.sql_content,
          category: formData.category || 'General',
          created_by: formData.created_by || 'Anonymous',
        },
      ]);

      if (!error) {
        setFormData({
          title: '',
          description: '',
          sql_content: '',
          category: '',
          created_by: '',
        });
        setShowAddForm(false);
        onDataAdded();
      }
    } catch (error) {
      console.error('Error adding SQL data:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredData = sqlData.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="sql-playground" className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full mb-6">
            <Database className="h-4 w-4" />
            <span className="text-sm font-semibold">Interactive SQL Playground</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Community SQL Repository
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Share and discover SQL queries, schemas, and examples from the community
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search SQL snippets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800 border-2 border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Add SQL Snippet</span>
          </button>
        </div>

        {showAddForm && (
          <div className="bg-slate-800 border-2 border-slate-700 rounded-2xl p-6 mb-8 animate-fade-in">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
              <Code className="h-6 w-6 text-blue-400" />
              <span>Add New SQL Snippet</span>
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-900 border-2 border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="e.g., Create Users Table"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Category
                  </label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-900 border-2 border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="e.g., Schema Design, Queries"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-3 bg-slate-900 border-2 border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="Brief description of what this SQL does..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  SQL Code *
                </label>
                <textarea
                  required
                  value={formData.sql_content}
                  onChange={(e) => setFormData({ ...formData, sql_content: e.target.value })}
                  rows={8}
                  className="w-full px-4 py-3 bg-slate-900 border-2 border-slate-700 rounded-lg text-white font-mono text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="SELECT * FROM users WHERE..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  value={formData.created_by}
                  onChange={(e) => setFormData({ ...formData, created_by: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-900 border-2 border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Anonymous"
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                >
                  {submitting ? 'Adding...' : 'Add Snippet'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-6 py-3 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6">
          {filteredData.map((item) => (
            <div
              key={item.id}
              className="bg-slate-800 border-2 border-slate-700 rounded-xl overflow-hidden hover:border-blue-500 transition-all"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold rounded-full">
                        {item.category}
                      </span>
                    </div>
                    {item.description && (
                      <p className="text-slate-400">{item.description}</p>
                    )}
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 mb-4">
                  <pre className="text-sm text-green-400 overflow-x-auto">
                    <code>{item.sql_content}</code>
                  </pre>
                </div>

                <div className="flex items-center justify-between text-sm text-slate-400">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{item.created_by}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(item.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(item.sql_content);
                    }}
                    className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs font-medium transition-colors"
                  >
                    Copy SQL
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <Database className="h-16 w-16 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 text-lg">
              {searchTerm ? 'No SQL snippets found matching your search.' : 'No SQL snippets yet. Be the first to add one!'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
