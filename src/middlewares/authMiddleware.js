import { checkIfUserExist } from "../services/userServices.js";
import { verifyJWT } from "../utils/jwt.js";

export const isAuthenticated = async (req, res, next) => {
    const token = req.headers["x-access-token"];
// check if jwt is passed in header
    if (!token) {
        return res.status(400).json({
            success: false,
            message: "Token is required"
        });
    } 
    // verification of token
    try {
        const response = verifyJWT(token);
        const doesUserExist = await checkIfUserExist(response.email);
        if (!doesUserExist) {
            return res.status(404).json({
                success: false,
                message: "User not Found"
            });
        }
        req.user = response;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "invalid Token"
        });
    }
}

export const isAdmin = async (req, res,next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "unauthorized"
        });
    }
    next();
}