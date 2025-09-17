"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const getAllDevelopmentGroups_1 = __importDefault(require("./content/getAllDevelopmentGroups"));
const db_1 = __importDefault(require("./db"));
const getMeetingForSingleGroup_1 = __importDefault(require("./content/getMeetingForSingleGroup"));
const cors = require('cors');
const expresss = require("express");
const PORT = 3000;
const app = expresss();
app.use(cors({
    origin: 'http://localhost:5173'
}));
app.use(express_1.default.json());
app.get("/hc", (req, res, next) => {
    res.send("api is work well");
});
app.get("/developments", (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield (0, getAllDevelopmentGroups_1.default)();
    res.send(result);
}));
app.get("/meetingPerGroup", (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const id = req.body.id;
    const result = yield (0, getMeetingForSingleGroup_1.default)(id);
    res.send(result);
}));
app.post("/add", (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { descreption, room_meeeting, start_date_time_date_time, end_date_time } = req.body;
    if (!descreption || !room_meeeting || !start_date_time_date_time || !end_date_time) {
        return res.status(400).json({
            message: "Missing required fields",
        });
    }
    const conn = yield (0, db_1.default)();
    const params = [descreption, room_meeeting];
    const [result] = yield conn.execute(`INSERT INTO meeting_management.meeting (descreption, room_meeeting,start_date_time_date_time,end_date_time)
             VALUES (?, ?,?,?)`, params);
    const insertedId = result.insertId;
    return res.status(201).json({
        message: "meeting created successfully",
        id: insertedId,
    });
}));
app.listen(PORT, (req, res, next) => {
    console.log(`api is running on port ${PORT}`);
});
