import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useWalletDetails } from "../src/services/payment.service";

interface Player {
  id: number;
  name: string;
  team: string;
  role: 'WK' | 'BAT' | 'AR' | 'BOWL';
  points: number;
  credits: number;
  selectedBy: number;
  playedLastMatch: boolean;
  imageUrl: string;
}

export interface SavedTeam {
  id: number;
  name: string;
  matchId: number;
  captain: Player;
  viceCaptain: Player;
  players: Player[];
  createdAt: string;
}

interface User {
  fullName: string;
  email: string;
  country: string;
  mobileNumber?: string;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;

  teams: SavedTeam[];
  addTeam: (team: Omit<SavedTeam, 'id' | 'createdAt'>) => void;
  updateTeam: (teamId: number, updates: Partial<SavedTeam>) => void;
  deleteTeam: (teamId: number) => void;
  getTeamsByMatch: (matchId: number) => SavedTeam[];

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

  userBalance: number;
  setUserBalance: (balance: number) => void;

  navigate?: any;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children, navigate }: { children: ReactNode; navigate?: any }) {

  const [user, setUser] = useState<User | null>(null);
  const [teams, setTeams] = useState<SavedTeam[]>([]);
  const [selectedPlayers, setSelectedPlayers] = useState<Player[]>([]);
  const [captain, setCaptain] = useState<Player | null>(null);
  const [viceCaptain, setViceCaptain] = useState<Player | null>(null);
  const [creditsRemaining, setCreditsRemaining] = useState(100);
  const [currentMatch, setCurrentMatch] = useState<any>(null);

  // Wallet API
  const { data } = useWalletDetails();
  const [userBalance, setUserBalance] = useState(0);

  // Load from localStorage (first time only)
  useEffect(() => {
    const savedUser = localStorage.getItem("fantasyUser");
    const savedTeams = localStorage.getItem("fantasyTeams");
    const savedBalance = localStorage.getItem("userBalance");

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedTeams) setTeams(JSON.parse(savedTeams));
    if (savedBalance) setUserBalance(parseFloat(savedBalance));

  }, []);

  // Save user
  useEffect(() => {
    if (user) localStorage.setItem("fantasyUser", JSON.stringify(user));
    else localStorage.removeItem("fantasyUser");
  }, [user]);

  // Save teams
  useEffect(() => {
    localStorage.setItem("fantasyTeams", JSON.stringify(teams));
  }, [teams]);

  // Save wallet balance
  useEffect(() => {
    localStorage.setItem("userBalance", userBalance.toString());
  }, [userBalance]);

  // Update wallet from API
  useEffect(() => {
    if (data && data.length > 0) {
      setUserBalance(data[0].totalamount);
    }
  }, [data]);

  // Team functions
  const addTeam = (team: Omit<SavedTeam, "id" | "createdAt">) => {
    const newTeam: SavedTeam = {
      ...team,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };
    setTeams(prev => [...prev, newTeam]);
  };

  const updateTeam = (teamId: number, updates: Partial<SavedTeam>) => {
    setTeams(prev =>
      prev.map(team => (team.id === teamId ? { ...team, ...updates } : team))
    );
  };

  const deleteTeam = (teamId: number) => {
    setTeams(prev => prev.filter(team => team.id !== teamId));
  };

  const getTeamsByMatch = (matchId: number) => {
    return teams.filter(team => team.matchId === matchId);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        teams,
        addTeam,
        updateTeam,
        deleteTeam,
        getTeamsByMatch,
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
        userBalance,
        setUserBalance,
        navigate,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return context;
}