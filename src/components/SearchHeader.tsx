import { Search, MapPin } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export const SearchHeader = () => {
  return (
    <div className="bg-primary text-primary-foreground p-4 rounded-b-3xl shadow-elevated">
        <div className="grid grid-cols-3 items-center mb-4">
          <div />
          <h1 className="text-xl font-bold text-center">ParkQwik</h1>
          <div className="flex justify-end">
            <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-glow/20">
              <MapPin className="w-4 h-4" />
            </Button>
          </div>
        </div>
      
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input 
          placeholder="Search area..." 
          className="pl-10 bg-card text-foreground border-none focus-visible:ring-2 focus-visible:ring-secondary"
        />
      </div>
    </div>
  );
};