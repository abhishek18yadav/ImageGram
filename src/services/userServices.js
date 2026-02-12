import { createUser, findUserByEmail } from "../repositiories/userRepository.js"
import { generateJwtToken } from "../utils/jwt.js";
import bcrypt from 'bcrypt'
 export async function signupUserService (user){
     try {
         const newUser = createUser(user);
         return newUser;
     } catch (error) {
         if (error.name === "MongoServerError" && error.code === 11000) {
             throw {
                 status: 400,
                 message:"User already exist"
             }
         }
         throw error;
    }
}
export async function signinUserService(userDetails) {
    try {
        // 1. Check if there is a valid registsred user with the email
        const user = await findUserByEmail(userDetails.email);
        if (!user) {
            throw {
                status: 404,
                message:"User not found"
            }
        }
        // checking password
        const isPasswordValid = bcrypt.compareSync(userDetails.password, user.password);
        if (!isPasswordValid) {
            throw {
                status: 401,
                message:"Invalid Password"
            }
        }
        const token = generateJwtToken({ email: user.email, _id: user._id, username: user.username,role:user.role|| "user" });
        return token;
    } catch (error) {
        throw error;
    }
}

export const checkIfUserExist = async (email)=>{
    try {
        const user = await findUserByEmail(email);
        return user;
    } catch (error) {
        throw error;
    }
}