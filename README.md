# Fantasy Sports Application

A complete fantasy sports platform with user authentication, match browsing, and team creation features.

## Team Building Flow

The complete fantasy team creation process:

1. **Match Selection** → Click any match card on home screen
2. **Create Team Screen** → Click "CREATE A TEAM" button
3. **Player Selection** → Select 11 players (max 10 from one team, within 100 credits)
   - Use role tabs (WK, BAT, AR, BOWL) to filter players
   - View player stats, selection %, and match participation
   - Add/remove players with budget tracking
4. **Choose Captain** → Select Captain (2x points) and Vice Captain (1.5x points)
   - See selection percentages for each role
   - Cannot select same player for both positions
5. **Team Preview** → View your team in cricket field formation
   - Edit team or share with friends
   - See final credits used and player distribution
   - Save and enter contests

## Features

### 1. Authentication Flow

#### Login Screen
- Email and password authentication
- "Forgot Password" functionality
- Terms and Conditions agreement checkbox
- Modern sports-themed gradient background
- Form validation

#### Registration Screen
- Full name, email, password fields
- Country selection dropdown (29+ countries)
- Terms and Conditions agreement
- Email format validation
- Password strength validation (minimum 6 characters)
- Auto-redirect to login after successful registration

### 2. Home Screen

#### Header
- App branding with logo
- Notification bell (with badge counter)
- Wallet/balance quick access
- Sport selection tabs (Cricket, Kabaddi)

#### Match Cards
- Tournament name and type
- Team matchup with flags/icons
- Match start time and countdown
- Prize pool display
- Free giveaway badges
- Click to create team

#### Special Offers
- Promotional banner for bonuses
- Call-to-action buttons

#### Bottom Navigation
- Home
- My Contest
- My Profile (opens drawer)
- More (navigates to More screen)

### 3. Profile Drawer
- User profile display (ROHIT HAMMERS 591832)
- My Balance quick access
- Menu items:
  - My Info & Settings
  - How to Play
  - More (navigates to More screen)
  - 24x7 Help & Support
- "More From Dream Sports" section with CriQ app promotion
- App version display (VERSION 6.3.1)

### 4. More Screen
Accessible from bottom navigation or profile drawer:
- Community Guidelines
- Jobs
- About Us
- Legality
- Terms And Conditions

### 5. Create Team Screen
Opens when clicking on a match card:
- Match details in header (teams, time remaining)
- Wallet access button
- Team creation prompt with motivational message
- "CREATE A TEAM" call-to-action button
- Bottom navigation (Contests, My Contests, My Teams)

### 6. Contest Details / Leaderboard Screen
Accessible from "View Contest" button on home screen:
- Match details in header (teams, time remaining, star/favorite, wallet)
- Prize pool display (₹75,000)
- Spots progress bar showing filled vs total spots
- FREE contest badge (green button)
- Contest info (750 winners, Upto 10 teams, Guaranteed)
- Tabs for "Winnings" and "Leaderboard"
- Leaderboard shows all participating teams (224,545 teams)
- Team list with usernames and team numbers
- Click on any team to view player details

### 7. Player Info Modal
Opens when clicking on a team in the leaderboard:
- Player photo and name (e.g., Tammy Beaumont)
- Player role (wicket keeper)
- Batting style (Right Hand Bat)
- Teams played for (England Women, Lightning, Welsh Fire, etc.)
- Overall stats (Matches: 1, Points: 28, Credits: 8.5)
- Match-wise Fantasy Stats section
- Detailed match performance (Points: 28.00, Selected By: 70.11%, Credits: 8.5)
- "ADD TO TEAM" button to add player to your fantasy team

### 8. Player Selection Screen (Team Building - Step 1)
Complete team building interface accessed from "CREATE A TEAM" button:
- Dark header with match countdown timer
- Team selection tracker showing players selected from each team (max 10 from one team)
- Players selected counter (0/11) and credits left (100.0)
- Visual green progress bars filling as players are selected
- **Clear Team** button to reset all selections
- Role-based tabs with counts: WK(1), BAT(4), AR(4), BOWL(2) - active tab shown in red
- Quick Create button for auto team selection
- Player cards showing:
  - Player photo with team badge
  - Name and selection percentage
  - "Played last match" indicator
  - Points and credits
  - Add/Remove buttons (green plus / red X)
  - Selected players highlighted with cream/beige background
- Column headers: SELECTED BY, POINTS, CREDITS
- Team Preview and Continue buttons at bottom
- Validation: Must select exactly 11 players within 100 credits budget

### 9. Choose Captain and Vice Captain Screen (Team Building - Step 2)
After selecting 11 players, choose captain and vice captain:
- Dark header showing time remaining
- Top section displays selected Captain (2x Points) and Vice Captain (1.5x Points)
- Lightning bolt separator between captain selections
- Player list grouped by role (Wicket Keeper, Batsman, All Rounder, Bowler)
- Each player shows:
  - Photo with team badge
  - Name and points
  - Captain (C) and Vice Captain (VC) selection buttons
  - Selection percentages (%C and %VC)
- Selected captain shown with red badge and background
- Selected vice captain shown with green badge and background
- TEAM PREVIEW and SAVE TEAM buttons at bottom
- Validation: Must select both captain and vice captain

### 10. Team Preview Screen (Team Building - Step 3)
Final cricket field visualization of your fantasy team:
- Beautiful gradient green background (cricket field aesthetic)
- VISION11 watermark pattern in background
- Header showing:
  - Team name (e.g., "Cricmamafan T1")
  - Edit Team button
  - Share button
  - Match score display (ENG-W 5:6 BD-W)
  - Player count (11/11) and Credits Left
- Cricket field layout with players positioned by role:
  - **Wicket Keeper** (top, red badge)
  - **Batters** (4 players with C/VC badges)
  - **All Rounders** (4 players with C/VC badges)
  - **Bowlers** (2 players at bottom)
- Each player card shows:
  - Circular photo with white border and shadow
  - Name on dark label
  - Credits (Cr)
  - Captain (C - red) or Vice Captain (VC - green) badge
- Legend at bottom explaining C (Captain 2x) and VC (Vice Captain 1.5x)
- Ability to go back and edit team or finalize

### 11. My Teams Screen
View and manage all your created fantasy teams:
- Red header with match info and countdown timer
- Saved team cards with gradient green background showing:
  - Team name with edit, copy, and share icons
  - Captain and Vice Captain photos with C/VC badges
  - Team distribution (e.g., ENG-W: 5, BD-W: 6)
  - Role breakdown (WK: 1, BAT: 4, AR: 4, BOWL: 2)
- "CREATE TEAM 2" button to add additional teams (max varies by contest)
- Bottom navigation with team count badge
- Access from "My Teams" tab in bottom navigation

## Technical Stack

- **React** with TypeScript
- **Tailwind CSS v4** for styling
- **Lucide React** for icons
- **Shadcn/ui** components (Sheet, Button, Input, Select, Dialog, etc.)

## Application Structure

```
/components
├── LoginScreen.tsx              # Email/password authentication
├── RegisterScreen.tsx           # User registration with validation
├── HomeScreen.tsx              # Main dashboard with matches
├── MatchCard.tsx               # Reusable match display component
├── ProfileDrawer.tsx           # User profile sidebar
├── MoreScreen.tsx              # App info and settings
├── CreateTeamScreen.tsx        # Team building orchestrator
├── PlayerSelectionScreen.tsx   # Step 1: Select 11 players
├── ChooseCaptainScreen.tsx     # Step 2: Choose C & VC
├── TeamPreviewScreen.tsx       # Step 3: Field visualization
├── MyTeamsScreen.tsx           # View saved teams
├── ContestDetailsScreen.tsx    # Leaderboard and contests
└── PlayerInfoModal.tsx         # Player statistics modal
```
- **Unsplash** for images

## Color Scheme

- Primary: Red (#DC2626) to Orange (#F97316) gradient
- Secondary: Green (#059669) for registration
- Accent: Various sport-specific colors
- Background: Gray (#F9FAFB)

## Screen Flow

```
Login Screen
    ↓
Registration Screen → (back to) Login Screen
    ↓
Home Screen
    ├→ Click Match Card → Create Team Screen
    ├→ Click "View Contest" → Contest Details Screen
    │       └→ Click Team → Player Info Modal
    ├→ Click "More" tab → More Screen
    │       └→ Click "Logout" → Login Screen
    └→ Click "My Profile" → Profile Drawer
```

## Usage

1. Start at the login screen
2. Register a new account or login with existing credentials
3. Browse upcoming matches on the home screen
4. Click on a match to create your fantasy team
5. Access profile settings and more options via bottom navigation
6. Explore additional features like Community Guidelines, Terms, etc. in the More screen

## Future Enhancements

- Backend integration with Supabase for real authentication
- Live match updates
- Team creation and player selection
- Contest participation
- Payment gateway integration
- Real-time leaderboards
- Push notifications
- User analytics and statistics
