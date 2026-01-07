import jwt from 'jsonwebtoken'
import 'dotenv/config'

const privateKey = process.env.PRIVATEKEY

export function createToken(id, username) {
    
    return jwt.sign({ id, username}, privateKey, { expiresIn: '1h' })

}


export function verifyToken(token) {
 
    return jwt.verify(token, privateKey)

}