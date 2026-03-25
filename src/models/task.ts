import { ObjectId } from "mongodb";

export default class Task {
    constructor(public text: string, public done: boolean, public id?: ObjectId) {}
}