import { GET_BOOKING_URL, GET_NOTIFICATION_URL } from "@/constants/Apis";
import api from "./api";
import { NotificationType } from "@/types/NotificationType";

export const getNotification = async (): Promise<NotificationType[]> => {
    try {
         const res = await api.get(GET_NOTIFICATION_URL)
         if(res.status === 200){
             return res.data['notifications'];
         } else {
             throw new Error("Failed to fetch notification");
         }
    } catch (error:any) {
        console.log("ERROR AT GET Notification" ,error)
        throw new Error(error.response?.data.error);
    }
}