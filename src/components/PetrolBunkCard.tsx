import { Star, Navigation } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

interface PetrolBunkCardProps {
  name: string;
  distance: string;
  rating: number;
  logo: string;
  onNavigate: () => void;
}

export const PetrolBunkCard = ({ name, distance, rating, logo, onNavigate }: PetrolBunkCardProps) => {
  return (
    <Card className="w-full bg-gradient-card shadow-card border-none p-4 hover:shadow-elevated transition-all duration-300 animate-slide-in">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
          <img 
            src={logo} 
            alt={`${name} logo`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate">{name}</h3>
          <div className="flex items-center gap-1 mt-1">
            <Star className="w-3 h-3 fill-secondary text-secondary" />
            <span className="text-sm text-muted-foreground">{rating}</span>
            <span className="text-xs text-muted-foreground ml-2">• {distance}</span>
          </div>
        </div>
      </div>
      
      <Button 
        size="sm" 
        variant="outline" 
        className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
        onClick={onNavigate}
      >
        <Navigation className="w-3 h-3 mr-2" />
        Navigate
      </Button>
    </Card>
  );
};