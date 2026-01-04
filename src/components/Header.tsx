import { BookOpen, Code, Database, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-2 rounded-lg">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">Tech Learning Hub</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-slate-600 hover:text-blue-600 font-medium transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('learning-paths')}
              className="text-slate-600 hover:text-blue-600 font-medium transition-colors"
            >
              Learning Paths
            </button>
            <button
              onClick={() => scrollToSection('resources')}
              className="text-slate-600 hover:text-blue-600 font-medium transition-colors"
            >
              Resources
            </button>
            <button
              onClick={() => scrollToSection('sql-playground')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all flex items-center space-x-2"
            >
              <Database className="h-4 w-4" />
              <span>SQL Playground</span>
            </button>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-slate-200">
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('learning-paths')}
              className="block w-full text-left px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg"
            >
              Learning Paths
            </button>
            <button
              onClick={() => scrollToSection('resources')}
              className="block w-full text-left px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg"
            >
              Resources
            </button>
            <button
              onClick={() => scrollToSection('sql-playground')}
              className="block w-full text-left px-4 py-2 bg-blue-600 text-white rounded-lg font-medium"
            >
              SQL Playground
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
