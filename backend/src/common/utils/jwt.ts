import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";

const getEnv = (key: string): string => {
  const value = process.env[key];

  if (!value) {
    throw new Error(`${key} is not defined`);
  }

  return value;
};

const generateAccessToken = (payload: JwtPayload) => {
  return jwt.sign(
    payload,
    getEnv("JWT_ACCESS_SECRET"),
    {
      expiresIn: getEnv("JWT_ACCESS_EXPIRES_IN") as any,
    }
  );
};

const verifyAccessToken = (token: string) => {
  return jwt.verify(token, getEnv("JWT_ACCESS_SECRET"));
};

const generateRefreshToken = (payload: JwtPayload) => {
  return jwt.sign(
    payload,
    getEnv("JWT_REFRESH_SECRET"),
    {
      expiresIn: getEnv("JWT_REFRESH_EXPIRES_IN") as any,
    }
  );
};

const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, getEnv("JWT_REFRESH_SECRET"));
};

const generateResetToken = () => {
  const resetToken = crypto.randomBytes(32).toString("hex");

  const hashedResetToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  return {
    resetToken,
    hashedResetToken,
  };
};

export {
  generateAccessToken,
  verifyAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  generateResetToken,
};