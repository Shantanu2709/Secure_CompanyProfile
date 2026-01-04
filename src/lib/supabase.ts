import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface CompanyInfo {
  id: string;
  name: string;
  description: string;
  mission: string;
  vision: string;
  founded_year: number;
  industry: string;
  created_at: string;
  updated_at: string;
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty_level: string;
  estimated_hours: number;
  icon: string;
  color: string;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface LearningModule {
  id: string;
  learning_path_id: string;
  title: string;
  description: string;
  content: string;
  order_index: number;
  estimated_hours: number;
  created_at: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: string;
  url: string;
  category: string;
  tags: string[];
  created_at: string;
}

export interface UserSqlData {
  id: string;
  title: string;
  description: string;
  sql_content: string;
  category: string;
  created_by: string;
  created_at: string;
  updated_at: string;
}
