import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Briefcase, 
  TrendingUp, 
  FileText, 
  Star, 
  Clock,
  MapPin,
  CheckCircle2
} from "lucide-react";
import { useDashboardData } from "@/hooks/useDashboard";
import { useAuth } from "@/contexts/AuthContext";

const Dashboard = () => {
  const { applications, savedJobs, profile } = useDashboardData();
  const { user } = useAuth();

  const stats = {
    applications: applications.data?.length || 0,
    interviews: applications.data?.filter(a => a.status === 'interview').length || 0,
    savedJobs: savedJobs.data?.length || 0,
  };

  const profileCompletion = profile.data ? 
    Math.round((Object.values(profile.data).filter(v => v !== null).length / 
    Object.keys(profile.data).length) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-foreground">
            Welcome back, {profile.data?.first_name || 'Job Seeker'}!
          </h1>
          <p className="text-muted-foreground">Here's what's happening with your job search</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Applications</p>
                  <p className="text-3xl font-bold text-foreground">{stats.applications}</p>
                </div>
                <div className="bg-primary/20 p-3 rounded-full">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Interviews</p>
                  <p className="text-3xl font-bold text-foreground">{stats.interviews}</p>
                </div>
                <div className="bg-accent/20 p-3 rounded-full">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Profile</p>
                  <p className="text-3xl font-bold text-foreground">{profileCompletion}%</p>
                </div>
                <div className="bg-secondary/20 p-3 rounded-full">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/10 to-accent/5 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Saved Jobs</p>
                  <p className="text-3xl font-bold text-foreground">{stats.savedJobs}</p>
                </div>
                <div className="bg-primary/20 p-3 rounded-full">
                  <Star className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Applications */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-primary" />
                  Your Applications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {applications.isLoading ? (
                  <div className="text-center py-8 text-muted-foreground">Loading...</div>
                ) : applications.data && applications.data.length > 0 ? (
                  applications.data.slice(0, 5).map((app: any) => (
                    <div
                      key={app.id}
                      className="p-4 rounded-lg border border-border hover:border-primary/30 hover:shadow-soft transition-all group"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {app.jobs.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">{app.jobs.company}</p>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={
                            app.status === 'interview' ? 'bg-accent/10 border-accent/30 text-accent' :
                            app.status === 'accepted' ? 'bg-green-500/10 border-green-500/30 text-green-600' :
                            app.status === 'rejected' ? 'bg-red-500/10 border-red-500/30 text-red-600' :
                            'bg-primary/10 border-primary/30 text-primary'
                          }
                        >
                          {app.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {app.jobs.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {new Date(app.applied_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    No applications yet. Start applying to jobs!
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Profile Completion & Saved Jobs */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Completion</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Overall Progress</span>
                      <span className="text-sm font-medium">{profileCompletion}%</span>
                    </div>
                    <Progress value={profileCompletion} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">Basic Information</span>
                    </div>
                    {profile.data?.bio && (
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span className="text-muted-foreground">Bio Added</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Saved Jobs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {savedJobs.data && savedJobs.data.length > 0 ? (
                    savedJobs.data.slice(0, 3).map((saved: any) => (
                      <div key={saved.id} className="flex items-start gap-3 pb-3 border-b border-border last:border-0">
                        <div className="bg-primary/10 p-2 rounded-full mt-1">
                          <Star className="h-3 w-3 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{saved.jobs.title}</p>
                          <p className="text-xs text-muted-foreground">{saved.jobs.company}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No saved jobs yet
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
