import {signupUserService ,signinUserService} from "../services/userServices.js"
export async function getProfile(req,res) {
    
    res.status(501).json({
        success: false,
        message: "not impl yet"
    });
}
export async function signup(req, res) {
    try {
        const user = await signupUserService(req.body);
        return res.status(201).json({
            success: true,
            message: "user created successfully",
            data: user,
        });
    } catch(error) {
        console.log(error);
        if (error.status) {
            return res.status(error.status).json({
                success: false,
                message: error.message
            });
        }
    }
    return res.status(500).json({
        success: false,
        message: "internal server error"
    });
}
export async function signin(req,res) {
    try {
        const response = await signinUserService(req.body);
        return res.status(200).json({
            success: true,
            message: "user signed in Successfully",
            data: response
        });
    } catch (error) {
        console.log(error);
        if (error.status) {
            res.status(error.status).json({
                success: false,
                message: error.message
            });
        }
    }
    return res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
}