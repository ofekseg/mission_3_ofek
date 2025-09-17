import mysql2 from "mysql2/promise";

async function getConnection() {
    try {
        const connection = await mysql2.createPool({
            host: "localhost",
            user: "root",
            password: "root",
            database: "meeting_management",
            port: 3306,
            connectionLimit: 10,
        });
        return connection;
    } catch (error) {
        throw error;
    }
}

export default getConnection;
