import { useMutation, useQueryClient } from "@tanstack/react-query";
import { API_URL } from "./url.service";
import axios from "axios";

const userPrefix = `${API_URL}`;

export const useUserHooks = () => {
  const login = async (obj: any) => {
    try {
      const response = await axios.post(
        `${userPrefix}/api/v1/users/login`,
        obj
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const register = async (obj: any) => {
    try {
      const response = await axios.post(
        `${userPrefix}/api/v1/registerNew`,
        obj
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const registerVerify = async (obj: any) => {
    try {
      const response = await axios.post(
        `${userPrefix}/api/v1/registerVerify`,
        obj,
        {
          headers: {
            Accept: "application/json",
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const forgotPassword = async (obj: any) => {
    try {
      const response = await axios.post(`${userPrefix}/forgotPassword`, obj);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const getProfile = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const response = await axios.post(
        `${userPrefix}/api/auth/me`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const editProfile = async (obj: any) => {
    try {
      const token = localStorage.getItem("authToken");
      const response = await axios.post(
        `${userPrefix}/api/v1/editProfile`,
        obj,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const notificationData = async (obj: any) => {
    try {
      const token = localStorage.getItem("authToken");
      const response = await axios.post(
        `${userPrefix}/api/v1/notificationdata`,
        obj,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  return {
    login,
    register,
    registerVerify,
    forgotPassword,
    getProfile,
    editProfile,
    notificationData,
  };
};

export const useUserLogin = () => {
  const api = useUserHooks();
  const { login } = api;
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: login,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
};

export const useUserRegister = () => {
  const api = useUserHooks();
  const { register } = api;
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: register,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
};

export const useUserRegisterVerify = () => {
  const api = useUserHooks();
  const { registerVerify } = api;
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: registerVerify,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
};

export const useUserForgotPassword = () => {
  const api = useUserHooks();
  const { forgotPassword } = api;
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: forgotPassword,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
};

export const useGetProfile = () => {
  const api = useUserHooks();
  const { getProfile } = api;
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: getProfile,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
      queryClient.setQueryData(["user"], data);
    },
  });
};

export const useEditProfile = () => {
  const api = useUserHooks();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: api.editProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
};

export const useNotificationData= () => {
  const api = useUserHooks();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: api.notificationData,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
};

