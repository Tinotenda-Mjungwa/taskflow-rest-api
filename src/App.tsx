import { motion } from 'motion/react';
import { Layout, Terminal, Shield, Database, BookOpen, CheckCircle2 } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 font-sans selection:bg-emerald-500/30">
      {/* Background Grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium tracking-wide uppercase">
            <CheckCircle2 className="w-3 h-3" />
            System Online
          </div>
          <h1 className="text-6xl font-bold tracking-tight text-white">
            TaskFlow <span className="text-zinc-500 font-light italic">REST API</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl leading-relaxed">
            A robust, layered backend architecture for task management. 
            Built with TypeScript, Express, and SQLite, following Spring Boot design patterns.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <FeatureCard 
            icon={<Shield className="w-5 h-5 text-emerald-400" />}
            title="JWT Authentication"
            description="Secure user registration and login with BCrypt password hashing and JWT token-based access control."
          />
          <FeatureCard 
            icon={<Layout className="w-5 h-5 text-emerald-400" />}
            title="Layered Architecture"
            description="Clean separation of concerns: Controllers, Services, Repositories, and Models for maximum maintainability."
          />
          <FeatureCard 
            icon={<Database className="w-5 h-5 text-emerald-400" />}
            title="Persistent Storage"
            description="SQLite database with better-sqlite3 for high-performance, local data persistence."
          />
          <FeatureCard 
            icon={<Terminal className="w-5 h-5 text-emerald-400" />}
            title="Advanced CRUD"
            description="Full Task management with pagination, filtering by status/priority, and search capabilities."
          />
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-white flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-emerald-400" />
                API Documentation
              </h2>
              <p className="text-zinc-400">
                Explore the full API specification and test endpoints directly via Swagger UI.
              </p>
            </div>
            <a 
              href="/api-docs" 
              className="px-8 py-4 bg-white text-black font-semibold rounded-xl hover:bg-emerald-400 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(52,211,153,0.3)]"
            >
              Open Swagger UI
            </a>
          </div>
        </motion.div>

        <footer className="mt-24 pt-8 border-t border-zinc-800 text-zinc-500 text-sm flex justify-between items-center">
          <p>© 2026 TaskFlow API. Built for performance and security.</p>
          <div className="flex gap-6">
            <span className="hover:text-zinc-300 cursor-pointer transition-colors">Documentation</span>
            <span className="hover:text-zinc-300 cursor-pointer transition-colors">GitHub</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800 hover:border-zinc-700 transition-all duration-300"
    >
      <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}
