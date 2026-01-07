import { db } from "../db/createMongo.js";
import { createHash } from "../hashing/hashing.js";

export class usersDal {

    static async findUser(username, password) {

        const result = await db.collection('users').find({ $and: [{'username': username}, {'password': password}]}).toArray()

        if (result.length === 0) {

            throw new Error("User not found.");
            
        }

        return result[0]

    }

    static async addUser(username, password) {

        const hashedPassword = createHash(password)

        await db.collection('users').insertOne({

            'username': username,
            'passwordHash': hashedPassword

        })

    }

}