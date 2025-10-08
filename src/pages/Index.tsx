import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import FeatureCard from "@/components/FeatureCard";
import ModuleCard from "@/components/ModuleCard";
import {
  Shield,
  Lightbulb,
  Briefcase,
  LayoutDashboard,
  Filter,
  Smartphone,
  Network,
  Users,
  Building2,
  Brain,
  Search,
  Settings,
} from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: Shield,
      number: "01",
      title: "Secure User Authentication",
      description: "Develop a secure user authentication system for job seekers and administrators",
    },
    {
      icon: Lightbulb,
      number: "02",
      title: "Intelligent Job Recommendation",
      description: "Implement an intelligent job recommendation algorithm based on skills, location, and experience",
    },
    {
      icon: Briefcase,
      number: "03",
      title: "Comprehensive Job Management",
      description: "Provide a comprehensive job management system for administrators to post and manage job listings",
    },
    {
      icon: LayoutDashboard,
      number: "04",
      title: "Personalized User Dashboards",
      description: "Create personalized user dashboards showing relevant job recommendations",
    },
    {
      icon: Filter,
      number: "05",
      title: "Advanced Filtering",
      description: "Enable advanced job filtering and search capabilities",
    },
    {
      icon: Smartphone,
      number: "06",
      title: "Responsive Web Interface",
      description: "Design a responsive web interface accessible across various devices",
    },
    {
      icon: Network,
      number: "07",
      title: "REST API Architecture",
      description: "Implement REST API architecture for scalable backend services",
    },
  ];

  const modules = [
    {
      icon: Users,
      title: "User Management",
      description: "Secure registration, login, and profile management for job seekers and administrators",
    },
    {
      icon: Building2,
      title: "Job Management",
      description: "Complete CRUD operations for job postings with detailed requirements and company information",
    },
    {
      icon: Brain,
      title: "Recommendation Engine",
      description: "AI-powered algorithm that matches user profiles with relevant job opportunities",
    },
    {
      icon: Search,
      title: "Search & Filter",
      description: "Advanced filtering by location, experience level, salary range, and company type",
    },
    {
      icon: LayoutDashboard,
      title: "User Dashboard",
      description: "Personalized interface showing recommended jobs, application status, and profile insights",
    },
    {
      icon: Settings,
      title: "Admin Panel",
      description: "Comprehensive management tools for job postings, user accounts, and system analytics",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Find Your Dream Job with AI-Powered Recommendations
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              An intelligent job portal platform that matches candidates with perfect opportunities using advanced
              algorithms and personalized insights
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/jobs">
                <Button variant="hero" size="lg" className="text-base">
                  Explore Jobs
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="outline" size="lg" className="text-base">
                  View Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Platform Features</h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive tools and capabilities for modern job searching
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2 text-foreground">MODULES</h2>
              <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {modules.map((module, index) => (
              <ModuleCard key={index} {...module} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary via-accent to-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4 text-primary-foreground">Ready to Get Started?</h2>
          <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of job seekers finding their perfect career match with our intelligent platform
          </p>
          <Link to="/register">
            <Button variant="secondary" size="lg" className="text-base">
              Create Your Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                JobPortal
              </h3>
              <p className="text-sm text-secondary-foreground/80">
                AI-powered job matching platform connecting talent with opportunities
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-secondary-foreground/80">
                <li>
                  <Link to="/jobs" className="hover:text-primary transition-colors">
                    Browse Jobs
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="hover:text-primary transition-colors">
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-secondary-foreground/80">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    API Reference
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-secondary-foreground/80">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center text-sm text-secondary-foreground/60">
            © 2025 JobPortal. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
