import { createContext, useContext, useState, ReactNode } from 'react';

interface Player {
  id: number;
  name: string;
  team: string;
  role: string;
  points: number;
  credits: number;
  image: string;
  selectedBy: number;
  stats?: {
    runs?: number;
    wickets?: number;
    average?: string;
    strikeRate?: string;
  };
}

interface AppContextType {
  selectedPlayers: Player[];
  setSelectedPlayers: (players: Player[]) => void;
  captain: Player | null;
  setCaptain: (player: Player | null) => void;
  viceCaptain: Player | null;
  setViceCaptain: (player: Player | null) => void;
  creditsRemaining: number;
  setCreditsRemaining: (credits: number) => void;
  currentMatch: any;
  setCurrentMatch: (match: any) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [selectedPlayers, setSelectedPlayers] = useState<Player[]>([]);
  const [captain, setCaptain] = useState<Player | null>(null);
  const [viceCaptain, setViceCaptain] = useState<Player | null>(null);
  const [creditsRemaining, setCreditsRemaining] = useState(100);
  const [currentMatch, setCurrentMatch] = useState<any>(null);

  return (
    <AppContext.Provider
      value={{
        selectedPlayers,
        setSelectedPlayers,
        captain,
        setCaptain,
        viceCaptain,
        setViceCaptain,
        creditsRemaining,
        setCreditsRemaining,
        currentMatch,
        setCurrentMatch,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
