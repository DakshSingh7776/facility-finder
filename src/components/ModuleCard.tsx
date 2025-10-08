import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface ModuleCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const ModuleCard = ({ icon: Icon, title, description }: ModuleCardProps) => {
  return (
    <Card className="group hover:shadow-card transition-all duration-300 bg-gradient-to-br from-muted/50 to-muted/30 border-primary/20 hover:border-primary/40">
      <CardContent className="p-8">
        <div className="flex flex-col gap-4">
          <div className="bg-primary p-4 rounded-full w-fit group-hover:scale-110 transition-transform duration-300">
            <Icon className="h-7 w-7 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-muted-foreground leading-relaxed">{description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ModuleCard;
