
export class db {
    data: { id: number; text: string; done: boolean; }[];

    constructor() {
        this.data = [
            { id: 1, text: "task 1", done: false },
            { id: 2, text: "task 2", done: false },
            { id: 3, text: "task 3", done: false },
            { id: 4, text: "task 4", done: false },
            { id: 5, text: "task 5", done: false },
            { id: 6, text: "task 6", done: false },
        ]
    }

    createTask = (text: string) => {
        if(text) {
            const newTask = {
                id: Date.now(),
                text: text,
                done: false
            };
            this.data.push(newTask);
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
                return this.data[taskIndex];
            } else {
                return { error: "Text wasn't written" };
            }
        } else {
            return { error: 'Task not found' };
        }
    }

    updateTaskStatus = (id: number, done: boolean) => {
        const taskIndex = this.data.findIndex(task => task.id === id);
        
        if(taskIndex !== -1) {
            this.data[taskIndex].done = done;
            return this.data[taskIndex];
        } else {
            return { error: 'Task not found' };
        }
    }

    deleteTask = (id: number) => {
        const taskIndex = this.data.findIndex(task => task.id === id);
    
        if(taskIndex !== -1) {
            this.data.splice(taskIndex, 1);
            return id;
        } else {
            return { error: 'Task not found' };
        }
    }

    deleteAllTasks = () => {
        this.data = [];

        return { error: 'List of tasks was deleted' };
    }
}