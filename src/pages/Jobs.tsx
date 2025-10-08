import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Briefcase, DollarSign, Clock } from "lucide-react";

const Jobs = () => {
  const jobListings = [
    {
      id: 1,
      title: "Senior Frontend Developer",
      company: "TechCorp Solutions",
      location: "San Francisco, CA",
      type: "Full-time",
      salary: "$120k - $160k",
      posted: "2 days ago",
      skills: ["React", "TypeScript", "Tailwind CSS"],
    },
    {
      id: 2,
      title: "Product Manager",
      company: "Innovation Labs",
      location: "Remote",
      type: "Full-time",
      salary: "$130k - $170k",
      posted: "3 days ago",
      skills: ["Product Strategy", "Agile", "Analytics"],
    },
    {
      id: 3,
      title: "UX Designer",
      company: "Creative Studio",
      location: "New York, NY",
      type: "Contract",
      salary: "$90k - $120k",
      posted: "1 week ago",
      skills: ["Figma", "UI Design", "User Research"],
    },
    {
      id: 4,
      title: "Backend Engineer",
      company: "DataFlow Inc",
      location: "Austin, TX",
      type: "Full-time",
      salary: "$110k - $150k",
      posted: "5 days ago",
      skills: ["Node.js", "PostgreSQL", "AWS"],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-6 text-foreground">Find Your Next Opportunity</h1>
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Job title, keywords, or company" className="pl-10" />
            </div>
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Location" className="pl-10" />
            </div>
            <Button variant="hero">Search Jobs</Button>
          </div>

          {/* Quick Filters */}
          <div className="flex gap-2 flex-wrap">
            <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
              Remote
            </Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
              Full-time
            </Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
              Contract
            </Badge>
            <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
              Entry Level
            </Badge>
          </div>
        </div>

        {/* Job Listings */}
        <div className="grid gap-4">
          {jobListings.map((job) => (
            <Card key={job.id} className="group hover:shadow-card transition-all duration-300 border-primary/10 hover:border-primary/30">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                      {job.title}
                    </CardTitle>
                    <p className="text-muted-foreground font-medium">{job.company}</p>
                  </div>
                  <Button variant="outline">Apply Now</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Briefcase className="h-4 w-4 text-primary" />
                    {job.type}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <DollarSign className="h-4 w-4 text-primary" />
                    {job.salary}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 text-primary" />
                    {job.posted}
                  </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {job.skills.map((skill, index) => (
                    <Badge key={index} variant="outline" className="bg-primary/5">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Jobs;
