import getConnection from "../db";

export default async function getMeetingForGroup(id:any) {
    const connection = await getConnection()
    const getQuery = `SELECT * FROM meeting_management.meeting where id_meeting=?`;
    const [result] = await connection.execute(getQuery, id);
    return result
}