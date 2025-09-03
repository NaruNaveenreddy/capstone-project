import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Heart, Mail, Lock, AlertCircle, Users, UserCheck, Shield } from 'lucide-react';
import { useAuthStore, UserRole } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('patient');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { signIn } = useAuthStore();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await signIn(email, password);
      if (error) {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: error,
        });
      } else {
        toast({
          title: "Welcome back!",
          description: "You've been successfully logged in.",
        });
        navigate('/');
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const roleConfigs = {
    patient: {
      icon: Users,
      label: 'Patient',
      description: 'Access your health records and appointments',
      demoEmail: 'patient@healthcare.com',
      demoPassword: 'patient123'
    },
    doctor: {
      icon: UserCheck,
      label: 'Doctor',
      description: 'Manage patients and medical records',
      demoEmail: 'doctor@healthcare.com',
      demoPassword: 'doctor123'
    },
    admin: {
      icon: Shield,
      label: 'Administrator',
      description: 'System administration and oversight',
      demoEmail: 'admin@healthcare.com',
      demoPassword: 'admin123'
    }
  };

  const currentConfig = roleConfigs[selectedRole];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-lighter via-secondary-lighter to-accent-lighter flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Heart className="h-12 w-12 text-primary" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              HealthCare Assistant
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Your caring companion for health management
          </p>
        </div>

        {/* Role Switcher */}
        <div className="mb-6">
          <Card className="shadow-md border-0 bg-card/95 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg text-center">Select Login Type</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {(Object.keys(roleConfigs) as UserRole[]).map((role) => {
                  const config = roleConfigs[role];
                  const Icon = config.icon;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                        selectedRole === role
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-muted hover:border-primary/50 hover:bg-muted/50'
                      }`}
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <Icon className="h-6 w-6" />
                        <span className="font-medium text-sm">{config.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                 <div className="flex items-center space-x-2 mb-1">
                   {(() => {
                     const Icon = currentConfig.icon;
                     return <Icon className="h-4 w-4 text-primary" />;
                   })()}
                   <span className="text-sm font-medium">{currentConfig.label} Access</span>
                 </div>
                <p className="text-xs text-muted-foreground">{currentConfig.description}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Login Card */}
        <Card className="shadow-lg border-0 bg-card/95 backdrop-blur-sm">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">
              {currentConfig.label} Login
            </CardTitle>
            <CardDescription className="text-center">
              Sign in to access your healthcare dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-primary to-primary-light hover:from-primary-light hover:to-primary transition-all duration-300"
                disabled={isLoading}
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{' '}
                <Link to="/register" className="text-primary hover:underline font-medium">
                  Create one here
                </Link>
              </p>
            </div>

            {/* Demo Credentials */}
            <div className="mt-6 p-4 bg-muted/50 rounded-lg border">
              <div className="flex items-center space-x-2 mb-3">
                <AlertCircle className="h-4 w-4 text-info" />
                <span className="text-sm font-medium">Demo Credentials for {currentConfig.label}</span>
              </div>
              <div className="space-y-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-full text-xs"
                  onClick={() => {
                    setEmail(currentConfig.demoEmail);
                    setPassword(currentConfig.demoPassword);
                  }}
                >
                  Use Demo {currentConfig.label} Account
                </Button>
                <div className="text-xs text-muted-foreground text-center">
                  <strong>Email:</strong> {currentConfig.demoEmail}<br />
                  <strong>Password:</strong> {currentConfig.demoPassword}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;