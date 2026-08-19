import bcrypt from "bcrypt";
import ApiError from "../../common/utils/ApiError.js";
import { findByEmail, createUser } from "./auth.repository.js";
import { generateAccessToken, generateRefreshToken } from "../../common/utils/jwt.js";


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

export { registerUser, loginUser };