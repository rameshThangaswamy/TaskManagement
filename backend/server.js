import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';
import cookieParser from "cookie-parser";

import authRouter from './routes/auth.route.js';
import workspaceRouter from './routes/workspace.route.js';
import boardRouter from './routes/board.route.js';
import listRouter from './routes/list.route.js';
import taskRouter from './routes/task.route.js';
import dbconnection from './db/dbConnection.js'

dotenv.config();
const app = express();
const PORT = process.env.PORT;

const corsOptions = {
  origin: 'http://localhost:5173', 
};
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(cors(corsOptions));
app.use(cookieParser())
app.use('/api/auth', authRouter);
app.use('/api/workspace', workspaceRouter);
app.use('/api/boards', boardRouter);
app.use('/api/lists', listRouter);
app.use('/api/tasks', taskRouter);


app.listen(PORT, () => {
    console.log(`Server is listening port : ${PORT}`)
    dbconnection();
})