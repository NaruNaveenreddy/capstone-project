import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useHealthcareStore } from '@/lib/store';
import { 
  Calendar, 
  Users, 
  FileText, 
  Heart, 
  Activity, 
  Clock,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { currentUser, patients, doctors, appointments, medicalRecords } = useHealthcareStore();

  const getDashboardStats = () => {
    const role = currentUser?.role;
    
    if (role === 'admin') {
      return [
        { 
          title: 'Total Patients', 
          value: patients.length, 
          icon: Users, 
          color: 'text-primary',
          bgColor: 'bg-primary/10'
        },
        { 
          title: 'Active Doctors', 
          value: doctors.length, 
          icon: Activity, 
          color: 'text-secondary',
          bgColor: 'bg-secondary/10'
        },
        { 
          title: 'Total Appointments', 
          value: appointments.length, 
          icon: Calendar, 
          color: 'text-accent',
          bgColor: 'bg-accent/10'
        },
        { 
          title: 'Medical Records', 
          value: medicalRecords.length, 
          icon: FileText, 
          color: 'text-info',
          bgColor: 'bg-info/10'
        }
      ];
    } else if (role === 'doctor') {
      const doctorAppointments = appointments.filter(apt => apt.doctorId === currentUser.id);
      const doctorPatients = new Set(doctorAppointments.map(apt => apt.patientId)).size;
      const todayAppointments = doctorAppointments.filter(apt => 
        apt.date === new Date().toISOString().split('T')[0] && 
        apt.status !== 'cancelled'
      );
      
      return [
        { 
          title: 'My Patients', 
          value: doctorPatients, 
          icon: Users, 
          color: 'text-primary',
          bgColor: 'bg-primary/10'
        },
        { 
          title: 'Today\'s Appointments', 
          value: todayAppointments.length, 
          icon: Clock, 
          color: 'text-secondary',
          bgColor: 'bg-secondary/10'
        },
        { 
          title: 'Total Appointments', 
          value: doctorAppointments.length, 
          icon: Calendar, 
          color: 'text-accent',
          bgColor: 'bg-accent/10'
        },
        { 
          title: 'Records Created', 
          value: medicalRecords.filter(r => r.doctorId === currentUser.id).length, 
          icon: FileText, 
          color: 'text-info',
          bgColor: 'bg-info/10'
        }
      ];
    } else { // patient
      const patientAppointments = appointments.filter(apt => apt.patientId === currentUser.id);
      const patientRecords = medicalRecords.filter(r => r.patientId === currentUser.id);
      const upcomingAppointments = patientAppointments.filter(apt => 
        apt.status === 'scheduled' || apt.status === 'confirmed'
      );
      
      return [
        { 
          title: 'Upcoming Appointments', 
          value: upcomingAppointments.length, 
          icon: Calendar, 
          color: 'text-primary',
          bgColor: 'bg-primary/10'
        },
        { 
          title: 'Medical Records', 
          value: patientRecords.length, 
          icon: FileText, 
          color: 'text-secondary',
          bgColor: 'bg-secondary/10'
        },
        { 
          title: 'Wellness Plans', 
          value: 0, 
          icon: Heart, 
          color: 'text-accent',
          bgColor: 'bg-accent/10'
        },
        { 
          title: 'Health Score', 
          value: '85%', 
          icon: TrendingUp, 
          color: 'text-success',
          bgColor: 'bg-success/10'
        }
      ];
    }
  };

  const getQuickActions = () => {
    const role = currentUser?.role;
    
    if (role === 'admin') {
      return [
        { title: 'Add New Patient', description: 'Register a new patient', link: '/patients', icon: Users },
        { title: 'Manage Doctors', description: 'View and manage doctor profiles', link: '/doctors', icon: Activity },
        { title: 'View All Appointments', description: 'Monitor hospital appointments', link: '/appointments', icon: Calendar }
      ];
    } else if (role === 'doctor') {
      return [
        { title: 'View My Patients', description: 'Access patient information', link: '/patients', icon: Users },
        { title: 'Today\'s Schedule', description: 'Check today\'s appointments', link: '/appointments', icon: Calendar },
        { title: 'Add Medical Record', description: 'Document patient visit', link: '/records', icon: FileText }
      ];
    } else {
      return [
        { title: 'Book Appointment', description: 'Schedule a visit with your doctor', link: '/my-appointments', icon: Calendar },
        { title: 'View My Records', description: 'Access your medical history', link: '/my-records', icon: FileText },
        { title: 'Wellness Plans', description: 'Get personalized health plans', link: '/wellness', icon: Heart }
      ];
    }
  };

  const stats = getDashboardStats();
  const quickActions = getQuickActions();

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-lg p-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Welcome back, {currentUser?.firstName}!
        </h1>
        <p className="text-muted-foreground text-lg">
          {currentUser?.role === 'admin' && "Manage your healthcare facility with ease."}
          {currentUser?.role === 'doctor' && "Ready to provide excellent care to your patients."}
          {currentUser?.role === 'patient' && "We're here to support your health journey."}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="transition-all duration-300 hover:shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-primary" />
              <span>Quick Actions</span>
            </CardTitle>
            <CardDescription>
              Common tasks to help you get started
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link key={index} to={action.link}>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start h-auto p-4 text-left hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{action.title}</h3>
                        <p className="text-sm text-muted-foreground">{action.description}</p>
                      </div>
                    </div>
                  </Button>
                </Link>
              );
            })}
          </CardContent>
        </Card>

        {/* Recent Activity / Health Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Heart className="h-5 w-5 text-secondary" />
              <span>Health Tips & Reminders</span>
            </CardTitle>
            <CardDescription>
              Personalized recommendations for better health
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 bg-success/10 rounded-lg">
                <Heart className="h-5 w-5 text-success mt-0.5" />
                <div>
                  <h4 className="font-medium text-success-foreground">Stay Hydrated</h4>
                  <p className="text-sm text-muted-foreground">Drink at least 8 glasses of water daily for optimal health.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 p-3 bg-info/10 rounded-lg">
                <Activity className="h-5 w-5 text-info mt-0.5" />
                <div>
                  <h4 className="font-medium text-info-foreground">Regular Exercise</h4>
                  <p className="text-sm text-muted-foreground">Aim for 30 minutes of physical activity most days of the week.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 p-3 bg-warning/10 rounded-lg">
                <AlertCircle className="h-5 w-5 text-warning mt-0.5" />
                <div>
                  <h4 className="font-medium text-warning-foreground">Preventive Care</h4>
                  <p className="text-sm text-muted-foreground">Schedule regular check-ups to catch health issues early.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;