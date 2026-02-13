import { useQuery, useMutation } from "@tanstack/react-query";
import axios from "axios";
import { API_URL } from "./url.service";

const matchPrefix = API_URL;

/* API FUNCTIONS */
export const useMatchHooks = () => {
  const getToken = () => localStorage.getItem("authToken");

  // --- Get Match List ---
  const getMatchList = async () => {
    const token = getToken();
    const { data } = await axios.get(`${matchPrefix}/api/v1/getMatchList`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });
    console.log("API data", data?.data);
    return data?.data || [];
  };

  // --- Get Contests ---
  const getContests = async (matchkey: string) => {
    const token = getToken();
    const { data } = await axios.post(
      `${matchPrefix}/api/v1/getContests`,
      { matchkey },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      },
    );
    return data?.data || data || [];
  };

  // --- Get All Categories ---
  const getAllCategories = async (matchkey: string, challengeid: string) => {
    const token = getToken();
    const { data } = await axios.get(`${matchPrefix}/api/v1/getAllCategories`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      params: { matchkey, challengeid },
    });
    return data?.data || [];
  };
  const joinedmatches = async (matchkey: string) => {
    const token = getToken();
    const { data } = await axios.get(`${matchPrefix}/api/v1/joinedmatches`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      // params: { matchkey },
    });
    console.log("data", data);
    return data || [];
  };

  // --- Get Leagues Details ---
  const getLeaguesDetails = async (challengeid: string) => {
    const token = getToken();
    const { data } = await axios.post(
      `${matchPrefix}/api/v1/leaugesdetails`,
      { challengeid },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      },
    );
    return data?.data || data || [];
  };

  // --- Get All Players ---
  const getAllPlayers = async (matchkey: string) => {
    const token = getToken();
    const { data } = await axios.post(
      `${matchPrefix}/api/v1/getAllPlayers`,
      { matchkey },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      },
    );
    return data?.data || data || [];
  };

  // --- Create My Team ---
  const createMyTeam = async (payload: {
    matchkey: string;
    teamnumber: number;
    players: string;
    captain: number;
    vicecaptain: number;
  }) => {
    const token = getToken();
    const { data } = await axios.post(
      `${matchPrefix}/api/v1/createMyTeam`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      },
    );
    return data;
  };

  // --- My Team ---
  const myTeam = async (matchkey: string) => {
    const token = getToken();
    const { data } = await axios.post(
      `${matchPrefix}/api/v1/myTeam`,
      { matchkey },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      },
    );

    return data?.data || data || [];
  };

  // --- View Joined Teams ---
  const viewJoinedTeam = async (matchkey: string, challengeid: string) => {
    const token = getToken();
    const { data } = await axios.post(
      `${matchPrefix}/api/v1/viewJoinedTeam`,
      { matchkey, challengeid },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      },
    );
    return data?.data || [];
  };

  // --- Get Joined Team Players ---
  const getJoinedTeamPlayers = async (teamid: string) => {
    const token = getToken();
    const { data } = await axios.post(
      `${matchPrefix}/api/v1/getJoinedTeamPlayers`,
      { teamid },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      },
    );
    return data?.data || [];
  };

  // --- Join League ---
  const joinLeague = async (payload: {
    matchkey: string;
    challengeid: string;
    teamid: string;
    type: string;
    times: number;
  }) => {
    const token = getToken();

    const { data } = await axios.post(
      `${matchPrefix}/api/v1/joinleauge`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      },
    );

    return data;
  };

  // --- My Joined Leagues ---
  const myJoinedLeagues = async (matchkey: string) => {
    const token = getToken();

    const { data } = await axios.post(
      `${matchPrefix}/api/v1/myjoinedleauges`,
      { matchkey },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      },
    );

    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.data)) return data.data;

    return [];
  };

  return {
    getMatchList,
    getContests,
    getAllCategories,
    getLeaguesDetails,
    getAllPlayers,
    createMyTeam,
    viewJoinedTeam,
    getJoinedTeamPlayers,
    myTeam,
    joinLeague,
    myJoinedLeagues,
    joinedmatches,
  };
};

/* REACT QUERY HOOKS */

// --- Match List ---
export const useMatchList = () => {
  const api = useMatchHooks();
  return useQuery({
    queryKey: ["matchList"],
    queryFn: api.getMatchList,
    staleTime: 1000 * 6000,
  });
};

// --- Contests ---
export const useContests = (matchkey: string) => {
  const api = useMatchHooks();
  return useQuery({
    queryKey: ["contests", matchkey],
    queryFn: () => api.getContests(matchkey),
    enabled: !!matchkey,
    staleTime: 0,
  });
};

// --- Categories ---
export const useAllCategories = (matchkey: string, challengeid: string) => {
  const api = useMatchHooks();
  return useQuery({
    queryKey: ["categories", matchkey, challengeid],
    queryFn: () => api.getAllCategories(matchkey, challengeid),
    enabled: !!matchkey && !!challengeid,
    staleTime: 1000 * 60,
  });
};

// --- League Details ---
export const useLeaguesDetails = (challengeid: string) => {
  const api = useMatchHooks();
  return useQuery({
    queryKey: ["leaguesDetails", challengeid],
    queryFn: () => api.getLeaguesDetails(challengeid),
    enabled: !!challengeid,
    staleTime: 0,
  });
};

// --- All Players ---
export const useAllPlayers = (matchkey: string) => {
  const api = useMatchHooks();
  return useQuery({
    queryKey: ["players", matchkey],
    queryFn: () => api.getAllPlayers(matchkey),
    enabled: !!matchkey,
    staleTime: 1000 * 60,
  });
};

export const useCreateMyTeam = () => {
  const api = useMatchHooks();
  return useMutation({
    mutationFn: api.createMyTeam,
  });
};

// --- My Teams ---
export const useMyTeam = (matchkey: string) => {
  const api = useMatchHooks();

  return useQuery({
    queryKey: ["myTeam", matchkey],
    queryFn: () => api.myTeam(matchkey),
    enabled: !!matchkey,
    staleTime: 0,
  });
};

export const useViewJoinedTeam = (matchkey: string, challengeid: string) => {
  const api = useMatchHooks();
  return useQuery({
    queryKey: ["joinedTeams", matchkey, challengeid],
    queryFn: () => api.viewJoinedTeam(matchkey, challengeid),
    enabled: !!matchkey && !!challengeid,
  });
};

export const useJoinedTeamPlayers = (teamid: string) => {
  const api = useMatchHooks();
  return useQuery({
    queryKey: ["joinedTeamPlayers", teamid],
    queryFn: () => api.getJoinedTeamPlayers(teamid),
    enabled: !!teamid,
  });
};

export const useJoinLeague = () => {
  const api = useMatchHooks();

  return useMutation({
    mutationFn: api.joinLeague,
  });
};

export const useMyJoinedLeagues = (matchkey?: string) => {
  const api = useMatchHooks();

  return useQuery({
    queryKey: ["myJoinedLeagues", matchkey],
    queryFn: () => api.myJoinedLeagues(matchkey!),
    enabled: !!matchkey,
    staleTime: 0,
  });
};

export const useJoinedmatches = (matchkey?: string) => {
  const api = useMatchHooks();

  return useQuery({
    queryKey: ["joinedmatches"],
    queryFn: () => api.joinedmatches(matchkey!),
    enabled: true,
    staleTime: 0,
  });
};
