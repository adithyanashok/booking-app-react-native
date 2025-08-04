export type DateTimeType = {
    _id: string,
    date: string,
    timeSlots:TimeSlots[],
}

export type TimeSlots = {
    _id:string,
    time: string,
    date?: string,
    isAvailable: boolean,
}