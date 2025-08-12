import { Gift } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

export const PromotionCard = () => {
  return (
    <Card className="bg-gradient-primary shadow-elevated border-none p-6 text-center animate-fade-in">
      <div className="text-primary-foreground">
        <Gift className="w-8 h-8 mx-auto mb-3 animate-bounce-in" />
        <h3 className="text-lg font-bold mb-2">
          Refer a Friend & Get 200ml Free Petrol
        </h3>
        <p className="text-sm opacity-90 mb-4">
          Share ParkQwik with friends and earn fuel rewards
        </p>
        <Button 
          variant="secondary" 
          className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-8"
        >
          Refer Now
        </Button>
      </div>
    </Card>
  );
};