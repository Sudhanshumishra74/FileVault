import * as authService from "./auth.service.js";
import type { Request, Response , CookieOptions} from "express";
import ApiResponse from "../../common/utils/ApiResponse.js";
import oauth2Client from "../../common/utils/googleOAuth.js";
import ApiError from "../../common/utils/ApiError.js";



const isProduction = process.env.NODE_ENV === "production";

const refreshCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  maxAge: 24 * 60 * 60 * 1000,
  path: "/auth",
};

const accessCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  maxAge: 15 * 60 * 1000,
  path: "/",
};

const registerUser = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  const result = await authService.registerUser(
    name,
    email,
    password
  );

  res.cookie(
    "accessToken",
    result.accessToken,
    accessCookieOptions
  );

  res.cookie(
    "refreshToken",
    result.refreshToken,
    refreshCookieOptions
  );

  return ApiResponse.created(
    res,
    "User registered successfully"
  );
};

const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const result = await authService.loginUser(
    email,
    password
  );

  res.cookie(
    "accessToken",
    result.accessToken,
    accessCookieOptions
  );

  res.cookie(
    "refreshToken",
    result.refreshToken,
    refreshCookieOptions
  );

  return ApiResponse.ok(
    res,
    "User logged in successfully"
  );
};


const logoutUser = async (req: Request, res: Response) => {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
  });

  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/auth",
  });

  return ApiResponse.ok(
    res,
    "User logged out successfully"
  );
};

const getCurrentUser = async (req: Request, res: Response) => {
  
    const { password, ...safeUser } = req.user!;
  
  return ApiResponse.ok(
    res,
    "Current user fetched successfully",
    safeUser
  );
};

/*==================== google auth ====================*/
const googleAuth = (req: Request, res: Response) => {
  const url = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: ["openid", "email", "profile"],
  });

  return res.redirect(url);
};

const googleCallback = async (req: Request, res: Response) => {
  const { code } = req.query;

  if (typeof code !== "string") {
    throw ApiError.badRequest("Google authorization code is missing");
  }

  const { tokens } = await oauth2Client.getToken(code);

 
  oauth2Client.setCredentials(tokens);

  const result = await authService.googleLogin(tokens);

  res.cookie(
    "accessToken",
    result.accessToken,
    accessCookieOptions
  );

  res.cookie(
    "refreshToken",
    result.refreshToken,
    refreshCookieOptions
  );

  return ApiResponse.ok(
    res,
    "Google login successful",
    null
  );
};

/*==================== google auth code end ====================*/

export {
  registerUser,
  loginUser,
 logoutUser,
  getCurrentUser,
  googleAuth,
  googleCallback
};
 

