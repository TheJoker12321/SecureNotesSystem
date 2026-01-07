import { db } from "../db/createMongo.js";
import { usersDal } from "./usersDal.js";


export class mainProject {

    static async register(username, password) {

        await usersDal.addUser(username, password)

    }

    static async login(username, password) {

        const result = await
    }
}