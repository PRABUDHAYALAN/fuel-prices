import { useState } from "react";
import { SearchHeader } from "@/components/SearchHeader";
import { FuelPriceCard } from "@/components/FuelPriceCard";
import { PetrolBunkCard } from "@/components/PetrolBunkCard";
import { PromotionCard } from "@/components/PromotionCard";
import { MapView } from "@/components/MapView";
import { Button } from "@/components/ui/button";
import { Map, ArrowLeft } from "lucide-react";

// Import petrol bunk logos
import indianOilLogo from "@/assets/indian-oil-logo.jpg";
import jioPetrolLogo from "@/assets/jio-petrol-logo.jpg";
import shellLogo from "@/assets/shell-logo.jpg";
import bharatPetroleumLogo from "@/assets/bharat-petroleum-logo.jpg";

const Index = () => {
  const [currentView, setCurrentView] = useState<'list' | 'map'>('list');
  const [fuelType, setFuelType] = useState<'petrol' | 'diesel'>('petrol');
  
  const fuelPrices = {
    petrol: { price: 105.65, change: 0.25 },
    diesel: { price: 99.25, change: -0.15 }
  };
  
  const petrolBunks = [
    {
      id: 1,
      name: "Indian Oil",
      distance: "2 km",
      rating: 4.0,
      logo: indianOilLogo
    },
    {
      id: 2,
      name: "Jio Petrol",
      distance: "4 km",
      rating: 4.2,
      logo: jioPetrolLogo
    },
    {
      id: 3,
      name: "Shell",
      distance: "6 km",
      rating: 4.5,
      logo: shellLogo
    },
    {
      id: 4,
      name: "Bharat Petroleum",
      distance: "8 km",
      rating: 5.0,
      logo: bharatPetroleumLogo
    }
  ];

  const handleNavigate = (bunkName: string) => {
    setCurrentView('map');
  };

  if (currentView === 'map') {
    return (
      <div className="min-h-screen bg-background max-w-md mx-auto relative">
        <div className="absolute top-4 left-4 z-10">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setCurrentView('list')}
            className="bg-card shadow-card"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
        <MapView />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SearchHeader />
      
      <div className="px-4 py-6 space-y-6 max-w-md mx-auto">
        {/* Fuel Price Section */}
        <FuelPriceCard 
          fuelType={fuelType}
          price={fuelPrices[fuelType].price}
          change={fuelPrices[fuelType].change}
          onToggle={setFuelType}
        />
        
        {/* Nearby Petrol Bunks */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Nearby Petrol Bunks</h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setCurrentView('map')}
              className="text-primary"
            >
              <Map className="w-4 h-4 mr-1" />
              Map View
            </Button>
          </div>
          
          <div className="space-y-3">
            {petrolBunks.map((bunk) => (
              <PetrolBunkCard
                key={bunk.id}
                name={bunk.name}
                distance={bunk.distance}
                rating={bunk.rating}
                logo={bunk.logo}
                onNavigate={() => handleNavigate(bunk.name)}
              />
            ))}
          </div>
        </div>
        
        {/* Promotion Section */}
        <PromotionCard />
      </div>
    </div>
  );
};

export default Index;
