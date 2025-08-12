import { useState } from "react";
import { Fuel, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface FuelPriceCardProps {
  fuelType: 'petrol' | 'diesel';
  price: number;
  change: number;
  onToggle: (type: 'petrol' | 'diesel') => void;
}

export const FuelPriceCard = ({ fuelType, price, change, onToggle }: FuelPriceCardProps) => {
  return (
    <Card className="bg-card shadow-card border-none p-6 animate-fade-in">
      <div className="flex justify-center gap-8 mb-6">
        <Button 
          variant={fuelType === 'petrol' ? 'default' : 'outline'}
          className={`relative ${fuelType === 'petrol' ? 'bg-primary shadow-glow' : ''}`}
          onClick={() => onToggle('petrol')}
        >
          <Fuel className="mr-2 h-4 w-4" />
          Petrol
          {fuelType === 'petrol' && (
            <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-secondary rounded-full animate-slide-in" />
          )}
        </Button>
        <Button 
          variant={fuelType === 'diesel' ? 'default' : 'outline'}
          className={`relative ${fuelType === 'diesel' ? 'bg-primary shadow-glow' : ''}`}
          onClick={() => onToggle('diesel')}
        >
          <Zap className="mr-2 h-4 w-4" />
          Diesel
          {fuelType === 'diesel' && (
            <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-secondary rounded-full animate-slide-in" />
          )}
        </Button>
      </div>
      
      <div className="text-center">
        <div className="text-4xl font-bold text-foreground mb-2 animate-bounce-in">
          ₹{price.toFixed(2)}
        </div>
        <div className={`text-sm font-medium ${change >= 0 ? 'text-primary' : 'text-destructive'}`}>
          {change >= 0 ? '+' : ''}{change.toFixed(2)} per litre
        </div>
        <div className="text-xs text-muted-foreground mt-1">
          Today's Rate in Mumbai
        </div>
      </div>
    </Card>
  );
};