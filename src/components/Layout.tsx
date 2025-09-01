import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useHealthcareStore } from '@/lib/store';
import { 
  Heart, 
  Calendar, 
  Users, 
  FileText, 
  Activity, 
  LogOut, 
  Stethoscope,
  Shield,
  User,
  Apple,
  Dumbbell
} from 'lucide-react';

const Layout = () => {
  const { currentUser, logout, isAuthenticated } = useHealthcareStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!isAuthenticated) {
    return <Outlet />;
  }

  const getNavigationItems = () => {
    const role = currentUser?.role;
    const baseItems = [
      { path: '/', label: 'Dashboard', icon: Activity },
    ];

    if (role === 'admin' || role === 'doctor') {
      baseItems.push(
        { path: '/patients', label: 'Patients', icon: Users },
        { path: '/appointments', label: 'Appointments', icon: Calendar },
        { path: '/medical-records', label: 'Medical Records', icon: FileText },
        { path: '/diet-plans', label: 'Diet Plans', icon: Apple },
        { path: '/exercise-plans', label: 'Exercise Plans', icon: Dumbbell }
      );
    }

    if (role === 'patient') {
      baseItems.push(
        { path: '/my-appointments', label: 'My Appointments', icon: Calendar },
        { path: '/my-records', label: 'My Records', icon: FileText },
        { path: '/diet-plans', label: 'Diet Plans', icon: Apple },
        { path: '/exercise-plans', label: 'Exercise Plans', icon: Dumbbell }
      );
    }

    if (role === 'admin') {
      baseItems.push(
        { path: '/doctors', label: 'Doctors', icon: Stethoscope }
      );
    }

    baseItems.push(
      { path: '/knowledge', label: 'Medical Knowledge', icon: Shield }
    );

    return baseItems;
  };

  const navigationItems = getNavigationItems();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Heart className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  HealthCare Assistant
                </h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                <span>{currentUser?.firstName} {currentUser?.lastName}</span>
                <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                  {currentUser?.role}
                </span>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleLogout}
                className="flex items-center space-x-2"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <nav className="w-64 bg-card border-r border-border h-[calc(100vh-73px)] overflow-y-auto">
          <div className="p-4 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;