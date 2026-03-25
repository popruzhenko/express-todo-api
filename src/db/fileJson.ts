import fs from 'fs'
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class db {
    path: string;
    data: { id: number; text: string; done: boolean; }[];

    constructor() {
        this.path = path.join(__dirname, "data.json"); 
        const dataJson = fs.readFileSync(this.path, "utf-8");
        this.data = JSON.parse(dataJson);
    }

    createTask = (text: string) => {
        if(text) {
            const newTask = {
                id: Date.now(),
                text: text,
                done: false
            };
            this.data.push(newTask);

            const parseData = JSON.stringify(this.data);

            fs.writeFileSync(this.path, parseData);

            return newTask;
        } else {
            return { error: 'Value of text was empty' };
        }
    }

    readAllTasks = () => {
        if(this.data) {
            return this.data;
        } else {
            return { error: "List of tasks is empty" };
        }
    }

    updateTaskText = (id: number, text: string) => {
        const taskIndex = this.data.findIndex(task => task.id === id);

        if(taskIndex !== -1) { 
            if(text) {
                this.data[taskIndex].text = text;
                const parseData = JSON.stringify(this.data);

                fs.writeFileSync(this.path, parseData);
                return this.data[taskIndex];
            } else {
                return { error: "Text wasn't written" };
            }
        } else {
            return { error: 'Task not found textFunc' };
        }
    }

    updateTaskStatus = (id: number, done: boolean) => {
        const taskIndex = this.data.findIndex(task => task.id === id);
        
        if(taskIndex !== -1) {
            this.data[taskIndex].done = done;

            
            const parseData = JSON.stringify(this.data);

            fs.writeFileSync(this.path, parseData);
            return this.data[taskIndex];
        } else {
            return { error: 'Task not found statusFunc' };
        }
    }

    deleteTask = (id: number) => {
        const taskIndex = this.data.findIndex(task => task.id === id);
    
        if(taskIndex !== -1) {
            this.data.splice(taskIndex, 1);

            
            const parseData = JSON.stringify(this.data);

            fs.writeFileSync(this.path, parseData);
            return id;
        } else {
            return { error: 'Task not found deleteTask' };
        }
    }

    deleteAllTasks = () => {
        this.data = [];
        const parseData = JSON.stringify(this.data);
        fs.writeFileSync(this.path, parseData);
        return { logo: 'List of tasks was deleted' };
    }
}