import type { Request, Response } from 'express'

import { db_mongo } from '../db/mongo.ts';

function parseBoolParam(v: string | undefined) {
  if (v === "true")  return true;
  if (v === "false") return false;
  return null;
}

export class Controller {
    static createTask = async (req: Request, res: Response) => {
        const text = req.body.text;

        if(text) {
            const database = new db_mongo(); 

            res.json({ data: await database.createTask(text) });
        }
    }

    static readAllTasks = async (req: Request, res: Response) => {
        const database = new db_mongo(); 
        
        res.json({ data: await database.readAllTasks() })
    }

    static updateTaskText = async (req: Request, res: Response) => {
        const taskId = req.params.id;
        const taskNewText = req.params.text;

        const database = new db_mongo(); 
        
        res.json({ data: await database.updateTaskText(taskId, taskNewText) });
    }

    static updateTaskStatus = async (req: Request, res: Response) => {
        const taskId = req.params.id;

        const taskNewStatus = parseBoolParam(req.params.done);

        const database = new db_mongo(); 
        
        res.json({ data: await database.updateTaskStatus(taskId, taskNewStatus) })      
    }

    static deleteTask = async (req: Request, res: Response) => {
        const taskId = decodeURIComponent(req.params.id);

        const database = new db_mongo(); 
        
        res.json({ data: await database.deleteTask(taskId) })    
    }

    static deleteAllTasks = async (req: Request, res: Response) => {
        const database = new db_mongo(); 

        res.json({ data: await database.deleteAllTasks() })    
    }
}


