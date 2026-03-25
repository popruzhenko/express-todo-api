
import { ObjectId } from "mongodb";
import { collections } from "./database.service";
import Task from "../models/task";
import { client } from "../index";
import e from "express";

export class db_mongo {
    
    public data: any[] = [];

    createTask = async (text: string) => {
        if(text) {
            const newTask = {
                text: text.trim(),
                done: false
            }

            const result = await collections.tasks?.insertOne(newTask);
            if(result?.insertedId) {
                return { id: result, ...newTask };
            } else {
                return { error: `Task wasn't created` }
            }
        } else {
            return { error: 'Value of text was empty' }
        }
    }

    readAllTasks = async () => {
        try {
            this.data = (await collections.tasks?.find({}).sort({ _id: 1 }).toArray());

            if(this.data) {
                return this.data;
            } else {
                return { error: "List of tasks is empty" };
            }
        }
        catch {
            console.log('cannot to read data')
        }        
    }

    updateTaskText = async (id: string, text: string) => { 
        if(ObjectId.isValid(id)) {
            if(text) {
                const updateTask = await collections.tasks?.findOneAndUpdate(
                    { _id: new ObjectId(id)}, 
                    { $set: { text: text.trim() }},
                    { returnDocument: "after" }   
                );
                            
                if(updateTask) {
                    return { ...updateTask };
                } else {
                    return { error: `Task wasn't updated` }
                }
            } else {
                return { error: 'Value of text was empty' }
            }
        } else {
            return { error: 'Id is not valid' }
        }        
    }
    
    updateTaskStatus = async (id: string, done: boolean | null) => { 
        if(ObjectId.isValid(id) && done != null) {
            console.log(done);
            const updateTask = await collections.tasks?.findOneAndUpdate(
                { _id: new ObjectId(id)}, 
                { $set: { done: done } },
                { returnDocument: "after" }   
            );
            return { ...updateTask };
            
        } else {
            return { error: 'Id is not valid' }
        }   
    }

    deleteTask = async (id: string) => {
        console.log(id);
        if(ObjectId.isValid(id)) {
            const deletedTask = await collections.tasks?.deleteOne(
                { _id: new ObjectId(id)}
            );
            if(deletedTask?.deletedCount) {
                return { id };
            } else {
                return { error: id }
            }
        } else {
            return { error: `Id is not valid ${id}` }
        }   
    }

    deleteAllTasks = async () => { 
        const deletedTask = await collections.tasks?.deleteMany();
        if(deletedTask.deletedCount) {
            return { data: `All tasks were deleted` };
        } else {
            return { error: `Decline deleted` }
        }  
    }

}
