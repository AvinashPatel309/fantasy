// Helper functions for ContestsScreen multi-team selection

export const handleTeamSelected = (
  team: any,
  selectedContest: any,
  setShowTeamSelector: (show: boolean) => void,
  setSelectedTeamForPayment: (team: any) => void,
  setContestForPayment: (contest: any) => void,
  setPaymentMultiplier: (multiplier: number) => void,
  setShowPaymentConfirmation: (show: boolean) => void,
  handleTeamToggle: (teamId: number) => void
) => {
  if (!selectedContest) return;
  
  // Check if this is a multi-entry contest
  const allowMultiEntry = selectedContest.multiEntry === true;
  
  if (allowMultiEntry) {
    // For multi-entry, toggle team selection
    handleTeamToggle(team.id);
  } else {
    // For single entry, proceed directly to payment
    setShowTeamSelector(false);
    setSelectedTeamForPayment(team);
    setContestForPayment(selectedContest);
    setPaymentMultiplier(1);
    setShowPaymentConfirmation(true);
  }
};

export const handleTeamToggle = (
  teamId: number,
  setSelectedTeamsForMultiEntry: React.Dispatch<React.SetStateAction<number[]>>,
  toast: any
) => {
  setSelectedTeamsForMultiEntry(prev => {
    if (prev.includes(teamId)) {
      return prev.filter(id => id !== teamId);
    } else {
      // Check if user can add more teams (max 22)
      if (prev.length >= 22) {
        toast.error('Maximum 22 teams can be selected');
        return prev;
      }
      return [...prev, teamId];
    }
  });
};

export const handleMultiTeamJoin = (
  selectedContest: any,
  selectedTeamsForMultiEntry: number[],
  myTeams: any[],
  setShowTeamSelector: (show: boolean) => void,
  setSelectedTeamForPayment: (teams: any) => void,
  setContestForPayment: (contest: any) => void,
  setPaymentMultiplier: (multiplier: number) => void,
  setShowPaymentConfirmation: (show: boolean) => void,
  toast: any
) => {
  if (!selectedContest) return;
  
  if (selectedTeamsForMultiEntry.length === 0) {
    toast.error('Please select at least one team');
    return;
  }
  
  // Get selected teams from myTeams
  const selectedTeams = myTeams.filter(team => selectedTeamsForMultiEntry.includes(team.id));
  
  // Close team selector
  setShowTeamSelector(false);
  
  // Store selected teams and contest for payment confirmation
  setSelectedTeamForPayment(selectedTeams); // Now it's an array
  setContestForPayment(selectedContest);
  setPaymentMultiplier(selectedTeamsForMultiEntry.length);
  
  // Show payment confirmation dialog
  setShowPaymentConfirmation(true);
};
