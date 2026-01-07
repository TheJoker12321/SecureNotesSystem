import bcrypt from 'bcrypt'


export function createHash(code, numberHashed = 10) {

    const hashed = bcrypt.hash(code, numberHashed)

    return hashed

}


export function verifyCode(code, hashedCode) {

    const isMatch = bcrypt.compare(code, hashedCode)

    return isMatch
    
}