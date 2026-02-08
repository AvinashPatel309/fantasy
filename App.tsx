import { useState, useEffect } from "react";
import "./styles/globals.css";
import { AppProvider } from "./components/AppContext";
import { SplashScreen } from "./components/SplashScreen";
import { LoginScreen } from "./components/LoginScreen";
import { RegisterScreen } from "./components/RegisterScreen";
import { ForgotPasswordScreen } from "./components/ForgotPasswordScreen";
import { HomeScreen } from "./components/HomeScreen";
import { ContestsScreen } from "./components/ContestsScreen";
import { CreateTeamScreen } from "./components/CreateTeamScreen";
import { PlayerSelectionScreen } from "./components/PlayerSelectionScreen";
import { ChooseCaptainScreen } from "./components/ChooseCaptainScreen";
import { TeamPreviewScreen } from "./components/TeamPreviewScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { MyAssetsScreen } from "./components/MyAssetsScreen";
import { FantasyPointSystemScreen } from "./components/FantasyPointSystemScreen";
import { LegalityScreen } from "./components/LegalityScreen";
import { TermsConditionsScreen } from "./components/TermsConditionsScreen";
import { PrivacyPolicyScreen } from "./components/PrivacyPolicyScreen";
import { DepositScreen } from "./components/DepositScreen";
import { WithdrawalScreen } from "./components/WithdrawalScreen";
import { TransactionsScreen } from "./components/TransactionsScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { HelpSupportScreen } from "./components/HelpSupportScreen";
import { MyMatchesScreen } from "./components/MyMatchesScreen";
import { MoreScreen } from "./components/MoreScreen";
import { MyContestsScreen } from "./components/MyContestsScreen";
import { MyTeamsScreenNew } from "./components/MyTeamsScreenNew";
import { ConvertScreen } from "./components/ConvertScreen";
import { UserGuideScreen } from "./components/UserGuideScreen";
import { FairPlayPolicyScreen } from "./components/FairPlayPolicyScreen";
import { TipsToWinScreen } from "./components/TipsToWinScreen";
import { ChangePasswordScreen } from "./components/ChangePasswordScreen";
import { ContestDetailsScreen } from "./components/ContestDetailsScreen";
import { LanguageScreen } from "./components/LanguageScreen";
import { PrivacySettingsScreen } from "./components/PrivacySettingsScreen";
import { SecurityQuestionsScreen } from "./components/SecurityQuestionsScreen";
import { ClearCacheScreen } from "./components/ClearCacheScreen";
import { DeleteAccountScreen } from "./components/DeleteAccountScreen";
import { VerificationScreen } from "./components/VerificationScreen";
import { ReferEarnScreen } from "./components/ReferEarnScreen";
import { MyPredictionsScreen } from "./components/MyPredictionsScreen";
import { ResultScreen } from "./components/ResultScreen";
import { LiveMatchesScreen } from "./components/LiveMatchesScreen";
import { PredictionScreen } from "./components/PredictionScreen";
import { MyPredictionsResultsScreen } from "./components/MyPredictionsResultsScreen";
import { MessagesScreen } from "./components/MessagesScreen";
import { Toaster } from "sonner";

export type Screen =
  | "splash"
  | "login"
  | "register"
  | "forgotPassword"
  | "home"
  | "contests"
  | "myContests"
  | "contestDetails"
  | "myTeams"
  | "createTeam"
  | "playerSelection"
  | "chooseCaptain"
  | "teamPreview"
  | "profile"
  | "verification"
  | "referEarn"
  | "myAssets"
  | "deposit"
  | "convert"
  | "withdrawal"
  | "transactions"
  | "settings"
  | "changePassword"
  | "language"
  | "privacySettings"
  | "securityQuestions"
  | "clearCache"
  | "deleteAccount"
  | "helpSupport"
  | "myMatches"
  | "pointSystem"
  | "legality"
  | "terms"
  | "privacy"
  | "more"
  | "userGuide"
  | "fairPlay"
  | "tipsToWin"
  | "myPredictions"
  | "result"
  | "liveMatches"
  | "prediction"
  | "myPredictionsResults"
  | "messages";

export default function App() {
  // Initialize state from localStorage or default to splash
  const [currentScreen, setCurrentScreen] = useState<Screen>(() => {
    const savedScreen = localStorage.getItem("currentScreen");
    return (savedScreen as Screen) || "splash";
  });

  const [screenData, setScreenData] = useState<any>(() => {
    const savedData = localStorage.getItem("screenData");
    try {
      return savedData ? JSON.parse(savedData) : null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    // Only run auth/splash logic if we are actually at splash or starting fresh
    if (currentScreen === "splash") {
      const token = localStorage.getItem("authToken");
      if (token) {
        setTimeout(() => handleNavigate("home"), 2000);
      } else {
        setTimeout(() => handleNavigate("login"), 2000);
      }
    }
  }, []); // Only runs once on mount, checks persistence

  // Handle Back Button (PopState)
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      // If state exists, restore it. If not, maybe default to home or handle exit?
      if (event.state && event.state.screen) {
        setCurrentScreen(event.state.screen);
        setScreenData(event.state.data);

        // Sync to local storage so refresh works on this back-navigated state
        localStorage.setItem("currentScreen", event.state.screen);
        if (event.state.data) {
          localStorage.setItem("screenData", JSON.stringify(event.state.data));
        } else {
          localStorage.removeItem("screenData");
        }
      } else {
        // If no state (e.g. initial load popped), maybe go home or let browser handle it
        // For this app, let's fallback to home if we pop to nothing
        // setCurrentScreen("home"); 
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleNavigate = (screen: Screen, data?: any) => {
    setCurrentScreen(screen);
    setScreenData(data);

    // Save to localStorage
    localStorage.setItem("currentScreen", screen);
    if (data) {
      localStorage.setItem("screenData", JSON.stringify(data));
    } else {
      localStorage.removeItem("screenData");
    }

    // Push to history
    // We only push if it's a new state to avoid duplicates if we just popped
    // But navigate() is usually explicit forward movement.
    window.history.pushState({ screen, data }, "", window.location.pathname);
  };

  // Alias for backward compatibility if needed, but we use handleNavigate
  const navigate = handleNavigate;

  const handleLogout = () => {
    localStorage.clear(); // Clears authToken, currentScreen, screenData, fantasyUser, etc.
    handleNavigate("login");
  };


  const renderScreen = () => {
    console.log("currentScreen", currentScreen)
    switch (currentScreen) {
      case "splash":
        return <SplashScreen />;
      case "login":
        return <LoginScreen navigate={navigate} />;
      case "register":
        return <RegisterScreen navigate={navigate} />;
      case "forgotPassword":
        return <ForgotPasswordScreen navigate={navigate} />;
      case "home":
        return <HomeScreen onNavigate={navigate} onLogout={handleLogout} />;
      case "contests":
        return <ContestsScreen onNavigate={navigate} data={screenData} />;
      case "myContests":
        return <MyContestsScreen onNavigate={navigate} data={screenData} />;
      case "contestDetails":
        return <ContestDetailsScreen onNavigate={navigate} data={screenData} />;
      case "myTeams":
        return <MyTeamsScreenNew onNavigate={navigate} data={screenData} />;
      case "createTeam":
        return <CreateTeamScreen onNavigate={navigate} data={screenData} />;
      case "playerSelection":
        return (
          <PlayerSelectionScreen
            onNavigate={navigate}
            data={{
              ...screenData,
              matchkey: screenData?.match?.matchkey,
            }}
            onBack={() => navigate("createTeam")}
            onContinue={(selectedPlayers) =>
              navigate("chooseCaptain", {
                ...screenData,
                matchkey: screenData?.match?.matchkey,
                selectedPlayers,
              })
            }
            match={screenData?.match}
            preSelectedPlayers={screenData?.preSelectedPlayers}
            isEditing={screenData?.isEditing}
          />
        );
      case "chooseCaptain":
        return (
          <ChooseCaptainScreen
            onNavigate={navigate}
            data={screenData}
            onBack={() => navigate("playerSelection", screenData)}
            onSaveTeam={(captain, viceCaptain) =>
              navigate("teamPreview", {
                ...screenData,
                captain,
                viceCaptain,
              })
            }
            selectedPlayers={screenData?.selectedPlayers || []}
            match={screenData?.match}
          />
        );

      case "teamPreview":
        return (
          <TeamPreviewScreen
            onNavigate={navigate}
            data={screenData}
            onBack={() => navigate("chooseCaptain", screenData)}
            onEditTeam={() => navigate("playerSelection", screenData)}
            selectedPlayers={screenData?.selectedPlayers || []}
            captain={screenData?.captain}
            viceCaptain={screenData?.viceCaptain}
            teamName={screenData?.teamName || "My Team"}
            match={screenData?.match}
          />
        );
      case "profile":
        return <ProfileScreen onNavigate={navigate} />;
      case "verification":
        return <VerificationScreen onNavigate={navigate} />;
      case "referEarn":
        return <ReferEarnScreen onNavigate={navigate} />;
      case "myAssets":
        return <MyAssetsScreen onNavigate={navigate} />;
      case "deposit":
        return <DepositScreen onNavigate={navigate} />;
      case "convert":
        return <ConvertScreen onNavigate={navigate} />;
      case "withdrawal":
        return <WithdrawalScreen onNavigate={navigate} />;
      case "transactions":
        return <TransactionsScreen onNavigate={navigate} />;
      case "settings":
        return <SettingsScreen onNavigate={navigate} />;
      case "changePassword":
        return <ChangePasswordScreen onNavigate={navigate} />;
      case "language":
        return <LanguageScreen onNavigate={navigate} />;
      case "privacySettings":
        return <PrivacySettingsScreen onNavigate={navigate} />;
      case "securityQuestions":
        return <SecurityQuestionsScreen onNavigate={navigate} />;
      case "clearCache":
        return <ClearCacheScreen onNavigate={navigate} />;
      case "deleteAccount":
        return <DeleteAccountScreen onNavigate={navigate} />;
      case "helpSupport":
        return <HelpSupportScreen onNavigate={navigate} data={screenData} />;
      case "myMatches":
        return <MyMatchesScreen onNavigate={navigate} />;
      case "pointSystem":
        return <FantasyPointSystemScreen onNavigate={navigate} />;
      case "legality":
        return <LegalityScreen onNavigate={navigate} />;
      case "terms":
        return <TermsConditionsScreen onNavigate={navigate} />;
      case "privacy":
        return <PrivacyPolicyScreen onNavigate={navigate} />;
      case "more":
        return <MoreScreen onNavigate={navigate} onLogout={handleLogout} />;
      case "userGuide":
        return <UserGuideScreen onNavigate={navigate} />;
      case "fairPlay":
        return <FairPlayPolicyScreen onNavigate={navigate} />;
      case "tipsToWin":
        return <TipsToWinScreen onNavigate={navigate} />;
      case "myPredictions":
        return <MyPredictionsScreen onNavigate={navigate} data={screenData} />;
      case "result":
        return <ResultScreen onNavigate={navigate} data={screenData} />;
      case "liveMatches":
        return <LiveMatchesScreen onNavigate={navigate} />;
      case "prediction":
        return <PredictionScreen onNavigate={navigate} data={screenData} />;
      case "myPredictionsResults":
        return <MyPredictionsResultsScreen onNavigate={navigate} />;
      case "messages":
        return <MessagesScreen onNavigate={navigate} />;
      default:
        return <HomeScreen onNavigate={navigate} />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-brand-darker">
        {renderScreen()}
        <Toaster position="top-center" />
      </div>
    </AppProvider>
  );
}
