// src/api/serviceApi.ts
import api from "./api";

export const getServices = async () => {
  try {
    const response = await api.get("/service/");
    console.log("RESPONSE ", response);
    if (response.status === 200) {
      return response.data;
    } else {
      throw new Error("Error Occured while fetching service");
    }
  } catch (error: any) {
    console.error(
      "Error fetching services:",
      error.response?.data || error.message
    );
    if (error.response?.status === 401) {
      throw new Error("Session expired");
    }
    throw new Error(error.response?.data.error);
  }
};

export const getAvailableDateTime = async () => {
  try {
    const response = await api.get("/date/available");
    if (response.status === 200) {
      return response.data;
    } else {
      throw new Error("Error occured while fetching date and time");
    }
  } catch (error: any) {
    console.error(
      "Error fetching services:",
      error.response?.data || error.message
    );
    if (error.response?.status === 401) {
      throw new Error("Session expired");
    }
    throw new Error(error.response?.data.error);
  }
};
