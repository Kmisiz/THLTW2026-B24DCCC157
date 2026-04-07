import React, { createContext, useContext, useState } from 'react';
import { Destination, TravelPlan } from './types';
import { mockDestinations as initialDestinations, initialTravelPlan } from './types/mockData';

// Create Context to share state between pages in TH06
interface TH06ContextType {
  destinations: Destination[];
  setDestinations: React.Dispatch<React.SetStateAction<Destination[]>>;
  travelPlans: TravelPlan[];
  setTravelPlans: React.Dispatch<React.SetStateAction<TravelPlan[]>>;
}

export const TH06Context = createContext<TH06ContextType | undefined>(undefined);

export const useTH06 = () => {
  const context = useContext(TH06Context);
  if (!context) throw new Error('useTH06 must be used within a TH06Provider');
  return context;
};

const App: React.FC = (props: any) => {
  const [destinations, setDestinations] = useState<Destination[]>(initialDestinations);
  const [travelPlans, setTravelPlans] = useState<TravelPlan[]>([initialTravelPlan]);

  return (
    <TH06Context.Provider value={{ destinations, setDestinations, travelPlans, setTravelPlans }}>
      <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
        {/* Umi 3 passes sub-routes as children to the layout component */}
        {props.children}
      </div>
    </TH06Context.Provider>
  );
};

export default App;
