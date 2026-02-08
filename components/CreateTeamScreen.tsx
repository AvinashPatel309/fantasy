import { useState } from "react";
import { PlayerSelectionScreen } from "./PlayerSelectionScreen";
import { SelectedPlayersTableScreen } from "./SelectedPlayersTableScreen";
import type { Screen } from "../App";
import { Player } from "../src/types/player";

interface CreateTeamScreenProps {
  onNavigate: (screen: Screen, data?: any) => void;
  data?: any;
}

type TeamBuildingStep = "selectPlayers" | "playersTable";

export function CreateTeamScreen({ onNavigate, data }: CreateTeamScreenProps) {
  const match = data?.match;
  const contest = data?.contest;
  const isEditing = data?.isEditing || false;
  const preSelectedPlayers = data?.preSelectedPlayers || [];
  const initialCaptain = data?.captain || null;
  const initialViceCaptain = data?.viceCaptain || null;
  const editTeam = data?.editTeam || null;

  const [step, setStep] = useState<TeamBuildingStep>("selectPlayers");
  const [selectedPlayers, setSelectedPlayers] =
    useState<Player[]>(preSelectedPlayers);
  const [captain, setCaptain] = useState<Player | null>(initialCaptain);
  const [viceCaptain, setViceCaptain] = useState<Player | null>(
    initialViceCaptain
  );

  console.log("step", step)

  const currentMatch = match || {
    team1: "ENG-W",
    team2: "BD-W",
    timeRemaining: "2h : 16m Left",
    lineupsAnnounced: true,
  };

  const handlePlayerSelectionComplete = (players: Player[]) => {
    setSelectedPlayers(players);
    setStep("playersTable");
  };

  const handleCaptainSelection = (capt: Player, viceCapt: Player) => {
    setCaptain(capt);
    setViceCaptain(viceCapt);
    onNavigate("contests", { match });
  };

  if (step === "selectPlayers") {
    return (
      <PlayerSelectionScreen
        onBack={() => onNavigate("contests", { match })}
        onContinue={handlePlayerSelectionComplete}
        onNavigate={onNavigate}
        match={currentMatch}
        preSelectedPlayers={selectedPlayers}
        isEditing={isEditing}
      />
    );
  }

  if (step === "playersTable" && selectedPlayers.length === 11) {
    return (
      <SelectedPlayersTableScreen
        selectedPlayers={selectedPlayers}
        onBack={() => setStep("selectPlayers")}
        onContinue={handleCaptainSelection}
        match={currentMatch}
        contest={contest}
        initialCaptain={initialCaptain}
        initialViceCaptain={initialViceCaptain}
        isEditing={isEditing}
        editTeam={editTeam}
      />
    );
  }

  return null;
}
