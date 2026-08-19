import ApiError from "../../common/utils/ApiError.js";
import type { Request, Response ,NextFunction } from "express";
import { verifyAccessToken } from "../../common/utils/jwt.js";
import { findById } from "./auth.repository.js";

 export const authenticateUser = async (req: Request, res: Response, next: NextFunction) => {
    const token =  req.cookies.accessToken

    if(!token){
        throw ApiError.unauthorized("Not authorized to access this resource") 
    }

    let decodedToken: any;
    try {
        decodedToken = verifyAccessToken(token);
    } catch (error) {
        throw ApiError.unauthorized("Invalid token");
    }

    const user  =  await findById(decodedToken.userId);

    if (!user) {
        throw ApiError.notFound("User not found");
    }

    req.user = user;
    next();
}
