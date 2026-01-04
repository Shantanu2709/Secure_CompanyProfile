import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import type { CompanyInfo, LearningPath, Resource, UserSqlData } from './lib/supabase';
import Header from './components/Header';
import Hero from './components/Hero';
import CompanySection from './components/CompanySection';
import LearningPathsSection from './components/LearningPathsSection';
import ResourcesSection from './components/ResourcesSection';
import SqlDataSection from './components/SqlDataSection';
import Footer from './components/Footer';

function App() {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null);
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [sqlData, setSqlData] = useState<UserSqlData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [companyResult, pathsResult, resourcesResult, sqlResult] = await Promise.all([
        supabase.from('company_info').select('*').maybeSingle(),
        supabase.from('learning_paths').select('*').order('order_index'),
        supabase.from('resources').select('*').order('created_at', { ascending: false }),
        supabase.from('user_sql_data').select('*').order('created_at', { ascending: false }).limit(10)
      ]);

      if (companyResult.data) setCompanyInfo(companyResult.data);
      if (pathsResult.data) setLearningPaths(pathsResult.data);
      if (resourcesResult.data) setResources(resourcesResult.data);
      if (sqlResult.data) setSqlData(sqlResult.data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSqlDataAdded = () => {
    loadData();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-slate-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header />
      <Hero companyInfo={companyInfo} />
      <CompanySection companyInfo={companyInfo} />
      <LearningPathsSection learningPaths={learningPaths} />
      <ResourcesSection resources={resources} />
      <SqlDataSection sqlData={sqlData} onDataAdded={handleSqlDataAdded} />
      <Footer companyInfo={companyInfo} />
    </div>
  );
}

export default App;
