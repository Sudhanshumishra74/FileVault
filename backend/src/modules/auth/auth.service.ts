import bcrypt from "bcrypt";
import ApiError from "../../common/utils/ApiError.js";
import { findByEmail, createUser, findByProviderId } from "./auth.repository.js";
import { generateAccessToken, generateRefreshToken } from "../../common/utils/jwt.js";
import oauth2Client from "../../common/utils/googleOAuth.js";
import getEnv from "../../common/utils/env.js";



 /*====================register user====================*/
const registerUser = async (name: string, email: string, password: string) => {
  const existingUser = await findByEmail(email);
  if(existingUser){
   throw ApiError.conflict("User already exists with this email");
  }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await createUser({ 
      name,
       email, 
       password: hashedPassword 
      });

    const accessToken = generateAccessToken({ userId: newUser.id });
    const refreshToken = generateRefreshToken({ userId: newUser.id });

    return { accessToken, refreshToken };
}

/*====================login user====================*/
const loginUser = async (email: string, password: string) => {
  const user = await findByEmail(email);

  if (!user || !user.password) {
    throw ApiError.unauthorized("Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    throw ApiError.unauthorized("Invalid email or password");
  }

  const accessToken = generateAccessToken({
    userId: user.id,
  });

  const refreshToken = generateRefreshToken({
    userId: user.id,
  });

  return {
    accessToken,
    refreshToken,
  };
};

/* ======== google auth ======== */
const googleLogin = async (tokens: any) => {
  if (!tokens.id_token) {
    throw ApiError.unauthorized("Google ID token is missing");
  }

  const googleClientId = getEnv("GOOGLE_CLIENT_ID");

  const ticket = await oauth2Client.verifyIdToken({
    idToken: tokens.id_token,
    audience: googleClientId,
  });

  const payload = ticket.getPayload();

  if (!payload || !payload.sub || !payload.email) {
    throw ApiError.unauthorized("Invalid Google account");
  }

  const googleId = payload.sub;
  const email = payload.email;
  const name = payload.name ?? "Google User";
  const avatar = payload.picture ?? null;

  // Check if this Google account already exists
  let user = await findByProviderId(googleId);

  if (!user) {
    // Check if this email already has an account
    user = await findByEmail(email);

    // Existing credentials account:
    // Don't automatically change provider.
    if (user) {
      throw ApiError.conflict(
        "An account already exists with this email. Please login with your existing account."
      );
    }
  }

  // Completely new Google user
  if (!user) {
    user = await createUser({
      name,
      email,
      password: null,
      provider: "google",
      providerId: googleId,
      avatar,
      emailVerified: payload.email_verified ?? false,
    });
  }

  // Generate FileVault's own JWTs
  const accessToken = generateAccessToken({
    userId: user.id,
  });

  const refreshToken = generateRefreshToken({
    userId: user.id,
  });

  return {
    accessToken,
    refreshToken,
  };
};
/*=====================google auth code end=====================*/

export { registerUser, loginUser, googleLogin };