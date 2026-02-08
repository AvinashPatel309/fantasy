# 👨‍💻 Developer Quick Reference - Team Creation Flow

## 🚀 Quick Start

### **Run the Application**
```bash
# The app is ready to run - no build needed
# Simply open in a modern browser
```

### **Test User Credentials**
```
Email: test@example.com
Password: test123
```

---

## 📁 Key Files

| File | Purpose | Lines |
|------|---------|-------|
| `/App.tsx` | Main app routing | 182 |
| `/components/CreateTeamScreen.tsx` | Flow orchestrator | 182 |
| `/components/PlayerSelectionScreen.tsx` | Player selection UI | 822 |
| `/components/ChooseCaptainScreen.tsx` | Captain selection UI | 300+ |
| `/components/TeamPreviewScreen.tsx` | Final preview | Existing |
| `/styles/globals.css` | Global styles & animations | 300+ |

---

## 🎯 Component Props Quick Reference

### **PlayerSelectionScreen**
```typescript
interface PlayerSelectionScreenProps {
  onBack: () => void;
  onContinue: (selectedPlayers: Player[]) => void;
  match: {
    team1: string;      // e.g., "ENG-W"
    team2: string;      // e.g., "BD-W"
    timeRemaining: string; // e.g., "2h : 16m Left"
  };
}
```

### **ChooseCaptainScreen**
```typescript
interface ChooseCaptainScreenProps {
  onBack: () => void;
  onSaveTeam: (captain: Player, viceCaptain: Player) => void;
  selectedPlayers: Player[]; // Must be exactly 11
  match: {
    team1: string;
    team2: string;
    timeRemaining: string;
  };
}
```

### **Player Interface**
```typescript
interface Player {
  id: number;
  name: string;
  team: string;              // "ENG" | "BAN"
  role: 'WK' | 'BAT' | 'AR' | 'BOWL';
  points: number;
  credits: number;           // e.g., 8.5
  selectedBy: number;        // Percentage, e.g., 51.84
  playedLastMatch: boolean;
  imageUrl: string;
  isAnnounced?: boolean;
  playerType?: string;       // "Spinner" | "Pacer"
}
```

---

## 🔧 Common Customizations

### **Change Maximum Players**
```typescript
// In PlayerSelectionScreen.tsx
// Line ~219, ~291, etc.

// Current
if (playersCount >= 11)

// Change to (e.g., 15 players)
if (playersCount >= 15)

// Also update progress bar segments (line ~340)
{[...Array(15)].map((_, i) => ...)}
```

### **Modify Credit Limit**
```typescript
// In PlayerSelectionScreen.tsx
// Line ~216

// Current
const creditsLeft = 100 - selectedPlayers.reduce(...);

// Change to (e.g., 120 credits)
const creditsLeft = 120 - selectedPlayers.reduce(...);
```

### **Adjust Role Limits**
```typescript
// In PlayerSelectionScreen.tsx
// Line ~218-225

const limits = {
  WK: { min: 1, max: 3 },   // Modify these
  BAT: { min: 2, max: 7 },
  AR: { min: 1, max: 6 },
  BOWL: { min: 2, max: 7 },
};
```

### **Change Team Distribution**
```typescript
// In PlayerSelectionScreen.tsx
// Line ~290-297

// Current: 4-7 players per team
if (playerTeamCount >= 7) {
  toast.error(`Maximum 7 players from ${player.team} allowed`);
  return;
}

// In canContinue() function
return team1Count >= 4 && team2Count >= 4 && 
       team1Count <= 7 && team2Count <= 7;
```

---

## 🎨 Style Customization

### **Change Brand Colors**
```css
/* In /styles/globals.css */

:root {
  --brand-primary: #e63946;      /* Main red */
  --brand-secondary: #f77f00;    /* Orange */
  --brand-accent: #fcbf49;       /* Gold */
  --brand-success: #06d6a0;      /* Green */
  --brand-dark: #1a1a2e;         /* Dark blue */
}
```

### **Modify Role Gradients**
```typescript
// In PlayerSelectionScreen.tsx or ChooseCaptainScreen.tsx
// Line ~297-302

const roleGradients = {
  WK: 'from-purple-500 to-pink-500',
  BAT: 'from-blue-500 to-cyan-500',
  AR: 'from-orange-500 to-red-500',
  BOWL: 'from-green-500 to-emerald-500',
};
```

### **Adjust Animation Speeds**
```typescript
// Motion animation transitions

// Current
transition={{ delay: index * 0.03 }}

// Faster
transition={{ delay: index * 0.01 }}

// Slower
transition={{ delay: index * 0.05 }}
```

---

## 🐛 Debugging Tips

### **Check State in Console**
```typescript
// Add anywhere in component
console.log('Selected Players:', selectedPlayers);
console.log('Credits Left:', creditsLeft);
console.log('Can Continue:', canContinue());
```

### **Verify Validation**
```typescript
// In canContinue() function
const wkCount = getRoleCount('WK');
console.log('WK Count:', wkCount, 'Valid:', wkCount >= 1 && wkCount <= 3);
```

### **Test Toast Notifications**
```typescript
// Trigger test toast
toast.success('Test message');
toast.error('Test error');
```

### **Check Player Data**
```typescript
// In PlayerSelectionScreen.tsx
console.log('Mock Players:', mockPlayers.length);
console.log('Filtered Players:', filteredPlayers.length);
```

---

## ⚡ Performance Tips

### **Optimize Player List**
```typescript
// Use React.memo for player cards
const PlayerCard = React.memo(({ player, onToggle }) => {
  // Card content
});
```

### **Lazy Load Images**
```typescript
// Already using ImageWithFallback component
// No additional changes needed
```

### **Debounce Filter**
```typescript
import { useMemo } from 'react';

const filteredPlayers = useMemo(() => {
  return activeRole === 'ALL' 
    ? mockPlayers 
    : mockPlayers.filter(p => p.role === activeRole);
}, [activeRole]);
```

---

## 🔄 State Management

### **Current Flow**
```
CreateTeamScreen (Parent)
  ├─ useState: step
  ├─ useState: selectedPlayers
  ├─ useState: captain
  └─ useState: viceCaptain
       │
       ├─ PlayerSelectionScreen
       │    └─ Local state: selectedPlayers
       │         └─ onContinue(players) → Parent
       │
       └─ ChooseCaptainScreen
            └─ Local state: captain, viceCaptain
                 └─ onSaveTeam(c, vc) → Parent
```

### **Add Global State (Optional)**
```typescript
// Using AppContext.tsx

// 1. Add to context
interface AppContextType {
  selectedTeam: Player[];
  setSelectedTeam: (players: Player[]) => void;
}

// 2. Use in components
const { selectedTeam, setSelectedTeam } = useAppContext();
```

---

## 📦 Add New Player Source

### **Connect to API**
```typescript
// Replace mockPlayers with API call

const [players, setPlayers] = useState<Player[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetch('/api/match/123/players')
    .then(res => res.json())
    .then(data => {
      setPlayers(data);
      setLoading(false);
    });
}, []);

// Show loading state
if (loading) return <LoadingSpinner />;
```

### **Map API Response**
```typescript
// Transform API data to Player interface
const mappedPlayers = apiData.map(p => ({
  id: p.playerId,
  name: p.playerName,
  team: p.teamCode,
  role: p.playerRole,
  points: p.fantasyPoints,
  credits: p.creditValue,
  selectedBy: p.selectedPercentage,
  playedLastMatch: p.inLastMatch,
  imageUrl: p.profileImage,
}));
```

---

## 🎭 Animation Reference

### **Available Animations**
```css
/* In globals.css */
.animate-slide-in-up      /* Element slides up */
.animate-slide-in-right   /* Element slides from left */
.animate-fade-in          /* Element fades in */
.animate-pulse-soft       /* Gentle pulsing */
```

### **Motion Variants**
```typescript
// Common motion patterns

// Scale on hover
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}

// Fade in
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}

// Slide up
initial={{ y: 20, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
```

---

## 🧪 Testing Scenarios

### **Valid Team**
```
✓ 11 players
✓ WK: 2 (within 1-3)
✓ BAT: 4 (within 2-7)
✓ AR: 3 (within 1-6)
✓ BOWL: 2 (within 2-7)
✓ ENG: 6, BAN: 5 (both within 4-7)
✓ Credits: 100.0 used
→ Can continue to captain selection
```

### **Invalid Scenarios to Test**
```
✗ 12 players (too many)
✗ 0 WK (below minimum)
✗ 8 BAT (above maximum)
✗ 8 players from one team (above max)
✗ 105 credits used (over budget)
→ Continue button disabled
→ Error toast shown
```

---

## 📊 Data Flow Diagram

```
App.tsx
  └─ selectedMatch (Match object)
       │
       ▼
  CreateTeamScreen
    └─ step: 'selectPlayers'
         │
         ▼
    PlayerSelectionScreen
      └─ onContinue(selectedPlayers: Player[])
           │
           ▼
      CreateTeamScreen
        └─ setSelectedPlayers(players)
        └─ setStep('chooseCaptain')
             │
             ▼
        ChooseCaptainScreen
          └─ selectedPlayers prop (11 players)
          └─ onSaveTeam(captain, viceCaptain)
               │
               ▼
          CreateTeamScreen
            └─ setCaptain(captain)
            └─ setViceCaptain(viceCaptain)
            └─ setStep('preview')
                 │
                 ▼
            TeamPreviewScreen
              └─ All team data passed as props
```

---

## 🔐 Validation Functions

### **Check if player can be added**
```typescript
const canAddPlayer = (player: Player): boolean => {
  // Check total
  if (playersCount >= 11) return false;
  
  // Check credits
  if (creditsLeft < player.credits) return false;
  
  // Check role limit
  const roleCount = getRoleCount(player.role);
  const limits = getRoleLimits(player.role);
  if (roleCount >= limits.max) return false;
  
  // Check team limit
  const teamCount = selectedPlayers
    .filter(p => p.team === player.team).length;
  if (teamCount >= 7) return false;
  
  return true;
};
```

### **Check if team is complete**
```typescript
const isTeamComplete = (): boolean => {
  // Must have exactly 11 players
  if (playersCount !== 11) return false;
  
  // Check role minimums
  if (getRoleCount('WK') < 1) return false;
  if (getRoleCount('BAT') < 2) return false;
  if (getRoleCount('AR') < 1) return false;
  if (getRoleCount('BOWL') < 2) return false;
  
  // Check team distribution (4-7 each)
  const team1 = selectedPlayers.filter(p => p.team === 'ENG').length;
  const team2 = selectedPlayers.filter(p => p.team === 'BAN').length;
  
  return team1 >= 4 && team1 <= 7 && 
         team2 >= 4 && team2 <= 7;
};
```

---

## 🎯 Common Issues & Solutions

### **Issue: Continue button not enabling**
```typescript
// Solution: Check canContinue() logic
// Ensure all validation passes
console.log('Players:', playersCount);
console.log('WK:', getRoleCount('WK'));
console.log('Team1:', team1Count, 'Team2:', team2Count);
```

### **Issue: Images not loading**
```typescript
// Solution: Using ImageWithFallback component
// Check image URLs are valid
// Fallback will show if image fails
```

### **Issue: Animations stuttering**
```typescript
// Solution: Check for layout shifts
// Use layout prop on motion.div
<motion.div layout>
  {/* Content */}
</motion.div>
```

### **Issue: Toast not showing**
```typescript
// Solution: Ensure Toaster component in App.tsx
<Toaster position="top-center" />

// Import toast correctly
import { toast } from 'sonner@2.0.3';
```

---

## 📚 External Dependencies

### **Required Imports**
```typescript
// Core
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Icons
import { 
  ArrowLeft, Star, TrendingUp, Zap, 
  Check, X, ChevronRight, Crown, Award 
} from 'lucide-react';

// Components
import { ImageWithFallback } from './figma/ImageWithFallback';

// Toast
import { toast } from 'sonner@2.0.3';
```

### **Version Notes**
- `sonner@2.0.3` - Specific version required
- `framer-motion` - Modern Framer Motion import
- `lucide-react` - Icon library (latest)

---

## 🚀 Build & Deploy

### **No Build Required**
```bash
# This is a client-side only application
# No build step necessary
# Simply deploy to any static host
```

### **Deploy to Vercel**
```bash
vercel deploy
```

### **Deploy to Netlify**
```bash
netlify deploy --prod
```

---

## 📝 Code Style Guide

### **Naming Conventions**
```typescript
// Components: PascalCase
PlayerSelectionScreen, ChooseCaptainScreen

// Functions: camelCase
handlePlayerSelect, canContinue

// Constants: UPPER_SNAKE_CASE
MAX_PLAYERS, CREDIT_LIMIT

// Props: camelCase
onBack, onContinue, selectedPlayers
```

### **File Structure**
```typescript
// 1. Imports
import { ... } from 'react';

// 2. Interfaces
interface PlayerSelectionScreenProps { }

// 3. Component
export function PlayerSelectionScreen({ }) {
  // 4. State
  const [state, setState] = useState();
  
  // 5. Functions
  const handleClick = () => { };
  
  // 6. Return JSX
  return (...);
}
```

---

**Last Updated:** October 7, 2025  
**Maintained By:** Figma Make AI  
**Status:** ✅ Production Ready
