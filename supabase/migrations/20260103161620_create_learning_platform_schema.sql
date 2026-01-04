/*
  # Learning Platform Database Schema

  ## Overview
  Creates a comprehensive database for a company learning platform with educational content,
  certification paths, and interactive SQL data storage.

  ## New Tables
  
  ### 1. `company_info`
  Stores company information and details
  - `id` (uuid, primary key)
  - `name` (text) - Company name
  - `description` (text) - Company description
  - `mission` (text) - Mission statement
  - `vision` (text) - Vision statement
  - `founded_year` (integer) - Year founded
  - `industry` (text) - Industry sector
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. `learning_paths`
  Stores certification and learning paths (AZ-204, etc.)
  - `id` (uuid, primary key)
  - `title` (text) - Path title (e.g., "AZ-204: Azure Developer")
  - `description` (text) - Detailed description
  - `category` (text) - Category (Azure, AWS, Programming, etc.)
  - `difficulty_level` (text) - Beginner, Intermediate, Advanced
  - `estimated_hours` (integer) - Estimated completion time
  - `icon` (text) - Icon identifier
  - `color` (text) - Theme color
  - `order_index` (integer) - Display order
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 3. `learning_modules`
  Individual modules within learning paths
  - `id` (uuid, primary key)
  - `learning_path_id` (uuid, foreign key) - References learning_paths
  - `title` (text) - Module title
  - `description` (text) - Module description
  - `content` (text) - Detailed content
  - `order_index` (integer) - Order within the path
  - `estimated_hours` (integer) - Module duration
  - `created_at` (timestamptz)

  ### 4. `resources`
  Educational resources and materials
  - `id` (uuid, primary key)
  - `title` (text) - Resource title
  - `description` (text) - Resource description
  - `type` (text) - Type (article, video, documentation, tool)
  - `url` (text) - External URL if applicable
  - `category` (text) - Category for filtering
  - `tags` (text[]) - Array of tags
  - `created_at` (timestamptz)

  ### 5. `user_sql_data`
  User-submitted SQL data and queries
  - `id` (uuid, primary key)
  - `title` (text) - Entry title
  - `description` (text) - Entry description
  - `sql_content` (text) - SQL query or data
  - `category` (text) - Category/tag
  - `created_by` (text) - Creator name (optional)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Public read access for company_info, learning_paths, modules, and resources
  - Public read/write for user_sql_data (with moderation capability)

  ## Notes
  - All tables use UUID primary keys
  - Timestamps track creation and updates
  - RLS policies allow public access for educational content
  - user_sql_data allows community contributions
*/

-- Create company_info table
CREATE TABLE IF NOT EXISTS company_info (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  mission text NOT NULL,
  vision text NOT NULL,
  founded_year integer,
  industry text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create learning_paths table
CREATE TABLE IF NOT EXISTS learning_paths (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  difficulty_level text DEFAULT 'Intermediate',
  estimated_hours integer DEFAULT 0,
  icon text DEFAULT 'BookOpen',
  color text DEFAULT 'blue',
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create learning_modules table
CREATE TABLE IF NOT EXISTS learning_modules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  learning_path_id uuid REFERENCES learning_paths(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  content text NOT NULL,
  order_index integer DEFAULT 0,
  estimated_hours integer DEFAULT 1,
  created_at timestamptz DEFAULT now()
);

-- Create resources table
CREATE TABLE IF NOT EXISTS resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  type text NOT NULL,
  url text,
  category text NOT NULL,
  tags text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Create user_sql_data table
CREATE TABLE IF NOT EXISTS user_sql_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  sql_content text NOT NULL,
  category text DEFAULT 'General',
  created_by text DEFAULT 'Anonymous',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE company_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_paths ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_sql_data ENABLE ROW LEVEL SECURITY;

-- RLS Policies for company_info (public read)
CREATE POLICY "Allow public read access to company info"
  ON company_info
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies for learning_paths (public read)
CREATE POLICY "Allow public read access to learning paths"
  ON learning_paths
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies for learning_modules (public read)
CREATE POLICY "Allow public read access to learning modules"
  ON learning_modules
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies for resources (public read)
CREATE POLICY "Allow public read access to resources"
  ON resources
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies for user_sql_data (public read and insert)
CREATE POLICY "Allow public read access to user SQL data"
  ON user_sql_data
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public insert to user SQL data"
  ON user_sql_data
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public update to user SQL data"
  ON user_sql_data
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- Insert sample company data
INSERT INTO company_info (name, description, mission, vision, founded_year, industry)
VALUES (
  'Tech Learning Hub',
  'Tech Learning Hub is a premier online learning platform dedicated to empowering developers and IT professionals with cutting-edge technical knowledge and practical skills. We provide comprehensive certification paths, hands-on tutorials, and real-world project experiences.',
  'To democratize technical education and make world-class learning resources accessible to everyone, everywhere. We believe in learning by doing and strive to create an environment where curiosity meets practical application.',
  'To become the world''s most trusted platform for technology education, helping millions of professionals advance their careers and transform their lives through quality learning experiences.',
  2024,
  'Education Technology'
) ON CONFLICT DO NOTHING;

-- Insert AZ-204 and other learning paths
INSERT INTO learning_paths (title, description, category, difficulty_level, estimated_hours, icon, color, order_index)
VALUES
  (
    'AZ-204: Developing Solutions for Microsoft Azure',
    'Master Azure development with comprehensive coverage of Azure compute, storage, security, and monitoring solutions. This certification path prepares you for the Microsoft AZ-204 exam and real-world Azure development.',
    'Microsoft Azure',
    'Intermediate',
    40,
    'Cloud',
    'blue',
    1
  ),
  (
    'AWS Certified Developer - Associate',
    'Learn to develop, deploy, and debug cloud-based applications using AWS. Cover AWS core services, architecture best practices, and serverless computing.',
    'Amazon AWS',
    'Intermediate',
    35,
    'CloudCog',
    'orange',
    2
  ),
  (
    'Full Stack Web Development',
    'Complete guide to modern web development covering React, Node.js, databases, and deployment. Build production-ready applications from scratch.',
    'Web Development',
    'Beginner',
    60,
    'Code',
    'green',
    3
  ),
  (
    'Docker & Kubernetes Mastery',
    'Master containerization and orchestration with Docker and Kubernetes. Learn to deploy, scale, and manage containerized applications in production.',
    'DevOps',
    'Advanced',
    30,
    'Container',
    'purple',
    4
  ),
  (
    'SQL & Database Design',
    'Deep dive into SQL, database design principles, optimization, and advanced querying techniques. Work with PostgreSQL, MySQL, and NoSQL databases.',
    'Database',
    'Beginner',
    25,
    'Database',
    'teal',
    5
  )
ON CONFLICT DO NOTHING;

-- Insert detailed modules for AZ-204
INSERT INTO learning_modules (learning_path_id, title, description, content, order_index, estimated_hours)
SELECT 
  lp.id,
  module.title,
  module.description,
  module.content,
  module.order_index,
  module.estimated_hours
FROM learning_paths lp
CROSS JOIN (
  VALUES
    (
      'Develop Azure Compute Solutions',
      'Learn to implement and manage Azure compute resources including App Services, Functions, and Container Instances.',
      '## Topics Covered:\n\n- **Azure App Service**: Deploy and configure web apps, implement continuous deployment\n- **Azure Functions**: Create serverless functions, configure triggers and bindings\n- **Azure Container Instances**: Deploy containerized applications\n- **Azure Kubernetes Service**: Orchestrate containers at scale\n\n## Key Skills:\n- Deploying applications to Azure App Service\n- Creating and debugging Azure Functions\n- Working with Docker containers\n- Managing application settings and secrets',
      1,
      10
    ),
    (
      'Develop for Azure Storage',
      'Master Azure Storage services including Blob, Queue, Table, and File storage with advanced features.',
      '## Topics Covered:\n\n- **Blob Storage**: Upload, download, and manage binary data\n- **Azure Cosmos DB**: Work with globally distributed NoSQL databases\n- **Azure Queue Storage**: Implement message queuing patterns\n- **Table Storage**: Store structured NoSQL data\n\n## Practical Applications:\n- Building file upload systems\n- Implementing queue-based architectures\n- Creating scalable data storage solutions\n- Managing data lifecycle and retention',
      2,
      8
    ),
    (
      'Implement Azure Security',
      'Implement authentication, authorization, and secure data access in Azure applications.',
      '## Topics Covered:\n\n- **Azure Key Vault**: Manage secrets, keys, and certificates\n- **Managed Identities**: Secure service-to-service authentication\n- **Azure AD Authentication**: Implement OAuth 2.0 and OpenID Connect\n- **Shared Access Signatures**: Control granular access to resources\n\n## Security Best Practices:\n- Never hardcode secrets or connection strings\n- Use managed identities for Azure resources\n- Implement least privilege access\n- Enable monitoring and auditing',
      3,
      8
    ),
    (
      'Monitor and Optimize Azure Solutions',
      'Learn to monitor application performance, troubleshoot issues, and optimize Azure resources.',
      '## Topics Covered:\n\n- **Application Insights**: Track performance and usage\n- **Azure Monitor**: Collect and analyze telemetry data\n- **Log Analytics**: Query and visualize logs\n- **Performance Optimization**: Identify and resolve bottlenecks\n\n## Monitoring Strategies:\n- Set up alerting and notifications\n- Create custom dashboards\n- Implement distributed tracing\n- Analyze application dependencies',
      4,
      7
    ),
    (
      'Connect to and Consume Azure Services',
      'Integrate with Azure services including API Management, Event Grid, and Service Bus.',
      '## Topics Covered:\n\n- **Azure API Management**: Create and manage APIs\n- **Azure Event Grid**: Build event-driven architectures\n- **Azure Service Bus**: Implement enterprise messaging\n- **Azure Logic Apps**: Create automated workflows\n\n## Integration Patterns:\n- RESTful API design\n- Event-driven architecture\n- Message queuing patterns\n- Microservices communication',
      5,
      7
    )
) AS module(title, description, content, order_index, estimated_hours)
WHERE lp.title = 'AZ-204: Developing Solutions for Microsoft Azure';

-- Insert sample resources
INSERT INTO resources (title, description, type, url, category, tags)
VALUES
  (
    'Microsoft Azure Documentation',
    'Official Microsoft Azure documentation with comprehensive guides, tutorials, and API references.',
    'documentation',
    'https://docs.microsoft.com/azure',
    'Azure',
    ARRAY['azure', 'documentation', 'microsoft']
  ),
  (
    'PostgreSQL Tutorial',
    'Complete PostgreSQL tutorial covering basics to advanced topics including query optimization and administration.',
    'article',
    'https://www.postgresql.org/docs/',
    'Database',
    ARRAY['postgresql', 'sql', 'database']
  ),
  (
    'React Official Documentation',
    'Learn React from the official documentation with interactive examples and best practices.',
    'documentation',
    'https://react.dev',
    'Web Development',
    ARRAY['react', 'javascript', 'frontend']
  ),
  (
    'Docker Getting Started',
    'Official Docker guide to containerization with hands-on tutorials and examples.',
    'article',
    'https://docs.docker.com/get-started/',
    'DevOps',
    ARRAY['docker', 'containers', 'devops']
  )
ON CONFLICT DO NOTHING;

-- Insert sample SQL data entries
INSERT INTO user_sql_data (title, description, sql_content, category, created_by)
VALUES
  (
    'Create Users Table',
    'Basic SQL to create a users table with common fields',
    'CREATE TABLE users (\n  id SERIAL PRIMARY KEY,\n  username VARCHAR(50) UNIQUE NOT NULL,\n  email VARCHAR(100) UNIQUE NOT NULL,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);',
    'Schema Design',
    'Admin'
  ),
  (
    'Query Active Users',
    'Get all users who logged in within the last 30 days',
    'SELECT \n  id, \n  username, \n  email, \n  last_login\nFROM users\nWHERE last_login >= NOW() - INTERVAL ''30 days''\nORDER BY last_login DESC;',
    'Queries',
    'Admin'
  ),
  (
    'Join Example - Orders with Customers',
    'Demonstrate INNER JOIN to combine order and customer data',
    'SELECT \n  o.order_id,\n  o.order_date,\n  c.customer_name,\n  c.email,\n  o.total_amount\nFROM orders o\nINNER JOIN customers c ON o.customer_id = c.id\nWHERE o.order_date >= ''2024-01-01''\nORDER BY o.order_date DESC;',
    'Joins',
    'Admin'
  )
ON CONFLICT DO NOTHING;