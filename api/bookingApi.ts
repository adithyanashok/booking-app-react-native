import { BOOKING_URL, CANCEL_BOOKING, COMPLETE_BOOKING, GET_BOOKING_URL, GET_STAFF_BOOKING_URL, RESCHEDULE_URL, UPDATE_BOOKING_STATUS } from '@/constants/Apis';
import api from './api';
import * as Notifications from "expo-notifications";

export const bookAppointment = async (staffId:string,service:[string],timeId:string, bookingId:string|null) => {
    try {
        const URL = bookingId ? `${RESCHEDULE_URL}/${bookingId}` : BOOKING_URL;
         const res = await api.post(URL, {
            staffId,
            service,
            timeId,
        })
        if(res.status === 201){
            return res.data;
        }else{
            throw new Error("Error occured while booking")
        }
    } catch (error:any) {
        throw new Error(error.response?.data.error);
    }
}

export const getAppointment = async (status:string = "confirmed") => {
    try {

         const res = await api.get(`${GET_BOOKING_URL}?status=${status}`)
        if(res.status === 200){
            return res.data;
        }else{
            throw new Error("Error occured while fetching appointments")
        }
    } catch (error:any) {
        console.log("ERROR AT GET APPOINTMENT" ,error)
        throw new Error(error.response?.data.error);
    }
}

export const getAppointmentByStaff = async (status:string = "confirmed") => {
    try {

         const res = await api.get(`${GET_STAFF_BOOKING_URL}?status=${status}`)
        if(res.status === 200){
            return res.data;
        }else{
            throw new Error("Error occured while fetching appointments")
        }
    } catch (error:any) {
        console.log("ERROR AT GET APPOINTMENT" ,error)
        throw new Error(error.response?.data.error);
    }
}

export const updateAppointmentStatus = async (status:string = "completed", bookingId: string) => {
    try {

         const res = await api.patch(`${UPDATE_BOOKING_STATUS}/${bookingId}`, {status})
        if(res.status === 200){
            return res.data;
        }else{
            throw new Error("Error occured while updating")
        }
    } catch (error:any) {
      console.error("updateAppointmentStatus:", error.response?.data || error.message);
        throw new Error(error.response?.data.error);
    }
}

export const cancelAppointment = async (bookingId:string) => {
    try {
         const res = await api.post(`${CANCEL_BOOKING}/${bookingId}`)
       if(res.status === 200){
            return res.data;
        }else{
            throw new Error("Error occured while cancelling")
        }
    } catch (error:any) {
      console.error("cancelAppointment:", error.response?.data || error.message);
        throw new Error(error.response?.data.error);
    }
}

export const completeAppointment = async (bookingId:string) => {
    try {
         const res = await api.patch(`${COMPLETE_BOOKING}/${bookingId}`)
       if(res.status === 200){
            return res.data;
        }else{
            throw new Error("Error occured while completing")
        }
    } catch (error:any) {
      console.error("cancelAppointment:", error.response?.data || error.message);
        throw new Error(error.response?.data.error);
    }
}