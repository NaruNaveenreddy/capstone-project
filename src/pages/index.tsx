// This page is no longer used - redirect handled in App.tsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHealthcareStore } from '@/lib/store';

const Index = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useHealthcareStore();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    } else {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Loading Healthcare Assistant...</h1>
        <p className="text-xl text-muted-foreground">Please wait while we redirect you.</p>
      </div>
    </div>
  );
};

export default Index;