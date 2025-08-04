import { GET_STAFF_URL } from '@/constants/Apis';
import api from './api';

export const getStaff = async (service:string) => {
  try {
    const response = await api.get(`${GET_STAFF_URL}/${service}`);
    if(response.status === 200){
      return response.data;
    }else{
      throw new Error("Error Occured while fetching staff")
    }
  } catch (error:any) {
    console.error('Error fetching Staff:', error.response?.data || error.message);
    if (error.response?.status === 401) {
      throw new Error('Session expired');
    }
    throw new Error(error.response?.data.error);
  }
};