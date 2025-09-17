import getConnection from "../db";

export default async function getDevelopmentGroups() {
    const connection = await getConnection()
    const getQuery = `SELECT * FROM meeting_management.development;`;
    const [result] = await connection.execute(getQuery, []);
    return result
}