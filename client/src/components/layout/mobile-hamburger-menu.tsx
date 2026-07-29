import { useState } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '@/hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  Home, 
  Workflow, 
  LayoutTemplate, 
  BarChart3, 
  PlayCircle,
  Brain,
  TestTube,
  Trophy,
  LogOut
} from 'lucide-react';

interface MenuItem {
  id: string;
  label: string;
  path: string;
  icon: React.ElementType;
}

const menuItems: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: Home },
  { id: 'workflows', label: 'Workflows', path: '/workflows', icon: Workflow },
  { id: 'builder', label: 'Workflow Builder', path: '/workflow-builder', icon: Brain },
  { id: 'templates', label: 'Templates', path: '/templates', icon: LayoutTemplate },
  { id: 'karma', label: 'Karma', path: '/karma', icon: Trophy },
  { id: 'analytics', label: 'Analytics', path: '/analytics', icon: BarChart3 },
  { id: 'executions', label: 'Executions', path: '/executions', icon: PlayCircle },
  { id: 'test', label: 'Test AI', path: '/test', icon: TestTube }
];

export default function MobileHamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const { logout } = useAuth();

  const handleNavigation = (path: string) => {
    setLocation(path);
    setIsOpen(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
      setIsOpen(false);
      setLocation('/landing');
    } catch (error) {
      console.error('Logout error:', error);
      // Even if logout fails, redirect to landing
      setLocation('/landing');
    }
  };

  return (
    <>
      {/* Hamburger Button - Fixed position */}
      <div className="fixed top-1 right-0 z-[9999] md:hidden">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="w-12 h-12 bg-gray-900/95 backdrop-blur-xl border border-blue-400/50 rounded-lg flex items-center justify-center shadow-2xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:border-blue-400/70 hover:bg-blue-500/20 transition-all duration-300"
        >
          {isOpen ? (
            <X className="w-4 h-4 text-white" />
          ) : (
            <Menu className="w-4 h-4 text-white" />
          )}
        </motion.button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden"
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="fixed right-0 top-0 h-screen w-80 bg-gray-900/95 backdrop-blur-xl border-l border-white/10 z-50 md:hidden flex flex-col"
            >
              {/* Menu Header */}
              <div className="p-6 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-white font-semibold text-lg">FlowCraft AI</h2>
                    <p className="text-gray-400 text-sm">Workflow Automation</p>
                  </div>
                </div>
              </div>

              {/* Menu Items - Scrollable */}
              <nav className="flex-1 overflow-y-auto p-4">
                <div className="space-y-2">
                  {menuItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = location === item.path;
                    
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavigation(item.path)}
                        className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors duration-150 ${
                          isActive
                            ? 'bg-blue-600/20 border border-blue-500/30 text-blue-400'
                            : 'text-gray-300 hover:bg-white/5 hover:text-white'
                        }`}
                        style={{
                          animationDelay: `${index * 50}ms`,
                          animation: 'slideIn 0.2s ease-out forwards',
                          opacity: 0
                        }}
                      >
                        <Icon className="w-5 h-5" />
                        <div className="flex flex-col items-start">
                          <span className="font-medium">{item.label}</span>
                          {item.id === 'builder' && (
                            <span className="text-xs text-gray-500">Desktop Only</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </nav>

              {/* Menu Footer - Fixed at bottom */}
              <div className="flex-shrink-0 p-4 border-t border-white/10">
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center space-x-2 p-2 bg-gray-800/30 border border-gray-600/30 text-gray-300 rounded-lg hover:bg-gray-700/40 hover:text-white transition-colors mb-3 text-sm"
                >
                  <LogOut className="w-3 h-3" />
                  <span>Logout</span>
                </motion.button>
                <div className="text-center">
                  <p className="text-gray-400 text-xs">v1.0.0 • Professional Platform</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}