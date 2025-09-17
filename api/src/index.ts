import express, { Request, Response, NextFunction } from "express"
import getDevelopmentGroups from "./content/getAllDevelopmentGroups";
import getConnection from "./db";
import getMeetingForGroup from "./content/getMeetingForSingleGroup";
const cors = require('cors');

const expresss = require("express")
const PORT = 3000

const app = expresss()

app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

app.get("/hc", (req: Request, res: Response, next: NextFunction) => {
    res.send("api is work well")
})

app.get("/developments", async (req: Request, res: Response, next: NextFunction) => {
    const result = await getDevelopmentGroups()
    res.send(result)
})

app.get("/meetingPerGroup", async (req: Request, res: Response, next: NextFunction) => {
    const id = req.body.id
    const result = await getMeetingForGroup(id)
    res.send(result)
})

app.post("/add", async (req: Request, res: Response, next: NextFunction) => {
        const { descreption, room_meeeting, start_date_time_date_time,end_date_time} = req.body;
        if (!descreption || !room_meeeting || !start_date_time_date_time|| !end_date_time) {
            return res.status(400).json({
                message: "Missing required fields",
            });
        }

        const conn = await getConnection();
        const params = [descreption, room_meeeting];
        const [result]: any = await conn.execute(
            `INSERT INTO meeting_management.meeting (descreption, room_meeeting,start_date_time_date_time,end_date_time)
             VALUES (?, ?,?,?)`,
            params
        );
        const insertedId = result.insertId;

        return res.status(201).json({
            message: "meeting created successfully",
            id: insertedId,
        });
    })

app.listen(PORT, (req: Request, res: Response, next: NextFunction) => {
    console.log(`api is running on port ${PORT}`)
})