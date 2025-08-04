import { UPDATE_USER } from "@/constants/Apis";
import api from "./api";

export const updateUser = async (name:string, email:string, phone:string) => {
    try {
         const res = await api.patch(`${UPDATE_USER}`, {username:name,email,phone})
        if(res.status === 200){
          return res.data;
        }else{
          throw new Error("Error occured while updating")
        }
    } catch (error:any) {
      console.error("updateUser:", error.response?.data || error.message);
        throw new Error(error.response?.data.error);
    }
}