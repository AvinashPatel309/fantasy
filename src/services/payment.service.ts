import { useQuery } from "@tanstack/react-query";
import { API_URL } from "./url.service";
import axios from "axios";

const userPrefix = `${API_URL}`;

export const useUserHooks = () => {
  const getWalletDetails = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const response = await axios.get(`${userPrefix}/api/v1/myWalletDetails`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  return {
    getWalletDetails,
  };
};

export const useWalletDetails = () => {
  const api = useUserHooks();
  return useQuery({
    queryKey: ["walletDetails"],
    queryFn: api.getWalletDetails,
    staleTime: 0,
  });
};