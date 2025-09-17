import axios from "axios";

export default async function addMeetingAPi(descreption: string, room_meeeting: string, start_date_time: string, end_date_time: string) {
    const newMeeting = {
        descreption,
        room_meeeting,
        start_date_time,
        end_date_time,
    }
    await axios.post(`http://localhost:3000/add`, newMeeting);
}

