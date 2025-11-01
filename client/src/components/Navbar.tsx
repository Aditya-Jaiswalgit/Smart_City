import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Building2, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-hero p-2 rounded-lg transition-transform group-hover:scale-105">
              <Building2 className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">Smart City</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link to="/">
              <Button 
                variant={isActive('/') ? 'default' : 'ghost'}
                className="transition-colors"
              >
                Dashboard
              </Button>
            </Link>
            <Link to="/complaints">
              <Button 
                variant={isActive('/complaints') ? 'default' : 'ghost'}
                className="transition-colors"
              >
                Complaints
              </Button>
            </Link>
            <Link to="/announcements">
              <Button 
                variant={isActive('/announcements') ? 'default' : 'ghost'}
                className="transition-colors"
              >
                Announcements
              </Button>
            </Link>
            <Link to="/profile">
              <Button 
                variant={isActive('/profile') ? 'default' : 'ghost'}
                className="transition-colors"
              >
                Profile
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block text-sm text-muted-foreground">
              {user.name}
            </span>
            <Button 
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="gap-2 hover:bg-destructive hover:text-destructive-foreground transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-3 flex gap-2 overflow-x-auto">
          <Link to="/">
            <Button 
              variant={isActive('/') ? 'default' : 'ghost'}
              size="sm"
            >
              Dashboard
            </Button>
          </Link>
          <Link to="/complaints">
            <Button 
              variant={isActive('/complaints') ? 'default' : 'ghost'}
              size="sm"
            >
              Complaints
            </Button>
          </Link>
          <Link to="/announcements">
            <Button 
              variant={isActive('/announcements') ? 'default' : 'ghost'}
              size="sm"
            >
              Announcements
            </Button>
          </Link>
          <Link to="/profile">
            <Button 
              variant={isActive('/profile') ? 'default' : 'ghost'}
              size="sm"
            >
              Profile
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
