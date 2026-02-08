import { useState } from 'react';
import { ArrowLeft, Users, Eye, Crown, Star, Plus, Edit } from 'lucide-react';
import { motion } from 'framer-motion';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { TeamFieldPreview } from './TeamFieldPreview';
import type { Screen } from '../App';
import { useMyTeam } from '../src/services/match.service';

interface MyTeamsScreenNewProps {
  onNavigate: (screen: Screen, data?: any) => void;
  data?: any;
}

export function MyTeamsScreenNew({ onNavigate, data }: MyTeamsScreenNewProps) {
  const match = data?.match;
  const matchkey = match?.matchkey || match?.key;

  const {
    data: myTeamsRaw = [],
  } = useMyTeam(matchkey);

  const myTeams =
    myTeamsRaw.length === 1 && myTeamsRaw[0]?.status === '0'
      ? []
      : myTeamsRaw;

  const validTeams = Array.isArray(myTeams)
    ? myTeams.filter(
      (t: any) =>
        t &&
        t.teamid &&
        Array.isArray(t.player)
    )
    : [];

  const formattedTeams = validTeams.map((team: any) => {
    const players = team.player || [];

    const captain =
      players.find((p: any) => p.captain === 1) || null;

    const viceCaptain =
      players.find((p: any) => p.vicecaptain === 1) || null;

    return {
      id: team.teamid,
      teamName: `Team ${team.teamnumber}`,
      teamnumber: team.teamnumber,
      createdAt: new Date().toISOString(),
      match,
      players: players.map((p: any) => ({
        ...p,
        role:
          p.role === 'keeper'
            ? 'WK'
            : p.role === 'batsman'
              ? 'BAT'
              : p.role === 'allrounder'
                ? 'AR'
                : 'BOWL',
      })),

      captain: captain
        ? {
          ...captain,
          role:
            captain.role === 'keeper'
              ? 'WK'
              : captain.role === 'batsman'
                ? 'BAT'
                : captain.role === 'allrounder'
                  ? 'AR'
                  : 'BOWL',
        }
        : null,

      viceCaptain: viceCaptain
        ? {
          ...viceCaptain,
          role:
            viceCaptain.role === 'keeper'
              ? 'WK'
              : viceCaptain.role === 'batsman'
                ? 'BAT'
                : viceCaptain.role === 'allrounder'
                  ? 'AR'
                  : 'BOWL',
        }
        : null,
    };
  });

  console.log("formattedTeams", formattedTeams)

  const [selectedTeam, setSelectedTeam] = useState<any>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleTeamClick = (team: any) => {
    setSelectedTeam(team);
    setIsPreviewOpen(true);
  };

  const handleEditTeam = (team: any, index?: number) => {
    console.log("team", team)
    setIsPreviewOpen(false);
    onNavigate('createTeam', {
      match: team.match,
      editTeam: team,
      isEditing: true,
      preSelectedPlayers: team.players,
      captain: team.captain,
      viceCaptain: team.viceCaptain,
      teamnumber: team.teamnumber || (index !== undefined ? index + 1 : 1)
    });
  };

  const getTeamColors = (playerTeam: string, team: any) => {
    const team1Name = team.match?.team1 || 'Team 1';
    return playerTeam === team1Name ? 'text-[#06d6a0]' : 'text-[#fcbf49]';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] flex flex-col">
      {/* Premium Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-[#e63946]/20 via-[#f77f00]/15 to-transparent rounded-full blur-[100px] animate-pulse-soft"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-bl from-[#fcbf49]/20 via-purple-500/10 to-transparent rounded-full blur-[90px] animate-pulse-soft" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="relative z-50 backdrop-blur-2xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e] border-b border-white/10 shadow-2xl"
      >
        <div className="relative">
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-700"></div>

          {/* Top Bar with Match Info */}
          <div className="relative px-5 py-4">
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('contests', { match })}
                className="w-11 h-11 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl flex items-center justify-center hover:from-white/20 hover:to-white/10 border border-white/20 transition-all shadow-lg flex-shrink-0"
              >
                <ArrowLeft className="w-5 h-5 text-white" />
              </motion.button>

              {/* Match Info - Inline */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex-1 relative overflow-hidden rounded-xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 shadow-lg"
              >
                {/* Premium gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#e63946]/10 via-[#fcbf49]/5 to-[#e63946]/10"></div>

                {/* Decorative accent line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#fcbf49] to-transparent opacity-60"></div>

                <div className="relative p-2">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-white text-xs">{match?.team1?.name || 'Team 1'}</span>
                    <div className="relative flex-shrink-0">
                      <div className="w-6 h-6 rotate-45 bg-gradient-to-br from-[#e63946] to-[#c52a36] rounded-lg shadow-lg shadow-[#e63946]/50 flex items-center justify-center">
                        <span className="text-xs text-white -rotate-45">VS</span>
                      </div>
                    </div>
                    <span className="text-white text-xs">{match?.team2?.name || 'Team 2'}</span>
                  </div>
                </div>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
              </motion.div>

              {/* Timer */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="px-3 py-2 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl rounded-xl border border-white/20 shadow-lg flex-shrink-0"
              >
                <motion.p
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-[#fcbf49] mb-0 text-sm"
                >
                  {match?.timeRemaining || '2h 30m'}
                </motion.p>
              </motion.div>
            </div>
          </div>

          {/* My Teams Section */}
          <div className="relative px-5 pb-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 shadow-2xl hover:shadow-[#fcbf49]/20 transition-all duration-300"
            >
              {/* Premium gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#fcbf49]/10 via-[#f77f00]/5 to-[#fcbf49]/10"></div>

              {/* Decorative accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#fcbf49] to-transparent opacity-60"></div>

              <div className="relative p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#fcbf49] to-[#f77f00] flex items-center justify-center shadow-lg">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <h2 className="text-white mb-0 text-lg">My Teams</h2>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl rounded-xl border border-white/20 shadow-lg"
                  >
                    <span className="text-white">
                      {formattedTeams.length} Team{formattedTeams.length !== 1 ? 's' : ''}
                    </span>
                  </motion.div>
                </div>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="relative flex-1 overflow-y-auto pb-24">
        {myTeams.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 px-4"
          >
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl flex items-center justify-center mb-6 border border-white/20">
              <Users className="w-12 h-12 text-white/40" />
            </div>
            <h3 className="text-white mb-2">No Teams Created</h3>
            <p className="text-white/60 text-center mb-6">
              Create your first team to join contests
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('createTeam', { match })}
              className="px-6 py-3 bg-gradient-to-r from-[#e63946] to-[#c52a36] text-white rounded-xl shadow-lg shadow-[#e63946]/30 hover:shadow-xl hover:shadow-[#e63946]/40 transition-all"
            >
              Create Team
            </motion.button>
          </motion.div>
        ) : (
          <div className="p-5 space-y-4">
            {formattedTeams.map((team: any, index: number) => (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02, y: -2 }}
                onClick={() => handleTeamClick(team)}
                className="relative group cursor-pointer"
              >
                {/* Premium Card */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 group-hover:animate-shimmer"></div>

                  {/* Gradient accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#fcbf49]/20 to-transparent rounded-bl-full"></div>

                  <div className="relative p-5">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-white mb-1">{team.teamName}</h3>
                        <p className="text-xs text-white/60 mb-0">
                          Created {new Date(team.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <p className="text-white/80 mb-0">{team.players.length} Players</p>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditTeam(team, index);
                          }}
                          className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#fcbf49] to-[#f77f00] flex items-center justify-center shadow-lg shadow-[#fcbf49]/30"
                        >
                          <Edit className="w-4 h-4 text-white" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTeamClick(team);
                          }}
                          className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#e63946] to-[#c52a36] flex items-center justify-center shadow-lg shadow-[#e63946]/30"
                        >
                          <Eye className="w-5 h-5 text-white" />
                        </motion.button>
                      </div>
                    </div>

                    {/* Captain and Vice-Captain */}
                    <div className="flex gap-3 mb-4">
                      <div className="flex-1 bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 backdrop-blur-sm rounded-xl p-3 border border-yellow-500/30 shadow-lg">
                        <div className="flex items-center gap-1.5 mb-1">
                          <Crown className="w-4 h-4 text-yellow-400" />
                          <span className="text-xs text-yellow-400">Captain</span>
                        </div>
                        <p className="text-white text-sm mb-0 truncate">{team.captain.name}</p>
                      </div>
                      <div className="flex-1 bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-sm rounded-xl p-3 border border-blue-500/30 shadow-lg">
                        <div className="flex items-center gap-1.5 mb-1">
                          <Star className="w-4 h-4 text-blue-400" />
                          <span className="text-xs text-blue-400">Vice-Captain</span>
                        </div>
                        <p className="text-white text-sm mb-0 truncate">{team.viceCaptain.name}</p>
                      </div>
                    </div>

                    {/* Team composition */}
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-3 py-1.5 bg-gradient-to-br from-purple-500/20 to-purple-600/10 backdrop-blur-sm rounded-lg border border-purple-500/30 text-purple-300">
                        WK: {team.players.filter((p: any) => p.role === 'WK').length}
                      </span>
                      <span className="px-3 py-1.5 bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-sm rounded-lg border border-blue-500/30 text-blue-300">
                        BAT: {team.players.filter((p: any) => p.role === 'BAT').length}
                      </span>
                      <span className="px-3 py-1.5 bg-gradient-to-br from-orange-500/20 to-orange-600/10 backdrop-blur-sm rounded-lg border border-orange-500/30 text-orange-300">
                        AR: {team.players.filter((p: any) => p.role === 'AR').length}
                      </span>
                      <span className="px-3 py-1.5 bg-gradient-to-br from-green-500/20 to-green-600/10 backdrop-blur-sm rounded-lg border border-green-500/30 text-green-300">
                        BOWL: {team.players.filter((p: any) => p.role === 'BOWL').length}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Premium glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#e63946]/0 via-[#fcbf49]/0 to-[#e63946]/0 group-hover:from-[#e63946]/20 group-hover:via-[#fcbf49]/20 group-hover:to-[#e63946]/20 blur-xl -z-10 transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Create New Team Button */}
      <motion.footer
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="relative z-40 px-5 pb-4 pt-3 bg-gradient-to-t from-[#0f0f1e] via-[#0f0f1e]/95 to-transparent pointer-events-none"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('createTeam', { match })}
          className="w-full bg-gradient-to-r from-[#e63946] via-[#f77f00] to-[#fcbf49] text-white rounded-xl px-6 py-3.5 relative overflow-hidden group shadow-lg shadow-[#e63946]/30 hover:shadow-xl hover:shadow-[#e63946]/40 transition-all pointer-events-auto"
        >
          {/* Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>

          <div className="relative flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" />
            <span>Create Team {formattedTeams.length + 1}</span>
          </div>
        </motion.button>
      </motion.footer>

      {/* Team Preview Sheet */}
      <Sheet open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <SheetContent
          side="bottom"
          className="h-[90vh] bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] border-t border-white/10"
        >
          {selectedTeam && (
            <div className="h-full flex flex-col">
              {/* Header */}
              <SheetHeader className="border-b border-white/10 pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <SheetTitle className="text-white text-xl mb-1">{selectedTeam.teamName}</SheetTitle>
                    <SheetDescription className="text-sm text-white/60">
                      {selectedTeam.match?.team1?.name || 'Team 1'} vs {selectedTeam.match?.team2?.name || 'Team 2'}
                    </SheetDescription>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleEditTeam(selectedTeam)}
                    className="px-4 py-2 bg-gradient-to-r from-[#fcbf49] to-[#f77f00] text-white rounded-xl flex items-center gap-2 shadow-lg shadow-[#fcbf49]/30"
                  >
                    <Edit className="w-4 h-4" />
                    <span>Edit Team</span>
                  </motion.button>
                </div>
              </SheetHeader>

              {/* Team Stats */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-xl p-3 border border-white/20">
                  <p className="text-xs text-white/60 mb-1">Players</p>
                  <p className="text-white text-lg mb-0">{selectedTeam.players.length}</p>
                </div>
                <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 backdrop-blur-xl rounded-xl p-3 border border-yellow-500/30">
                  <p className="text-xs text-yellow-400 mb-1">Captain</p>
                  <p className="text-white text-sm mb-0 truncate">{selectedTeam.captain.name}</p>
                </div>
                <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-xl rounded-xl p-3 border border-blue-500/30">
                  <p className="text-xs text-blue-400 mb-1">Vice-Captain</p>
                  <p className="text-white text-sm mb-0 truncate">{selectedTeam.viceCaptain.name}</p>
                </div>
              </div>

              {/* Cricket Field Preview */}
              <div className="flex-1 overflow-y-auto mt-4">
                <TeamFieldPreview
                  players={selectedTeam.players}
                  captain={selectedTeam.captain}
                  viceCaptain={selectedTeam.viceCaptain}
                  showCredits={true}
                />
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}