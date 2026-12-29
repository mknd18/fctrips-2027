import jwt, { JwtPayload, Secret } from "jsonwebtoken";
// import { EUserRole } from "../constants/application";
import config from "../config/config";
import ms from "ms";
import { getRedisClient } from "../config/redis";

export interface IAccessTokenPayload {
  id: string;
  // role: EUserRole;
  // fullname: string;
  // email: string;
}

// Generate Access Token
export const generateAccessToken = async (
  payload: IAccessTokenPayload,
): Promise<string> => {
  return await jwt.sign(payload, config.ACCESS_TOKEN_SECRET as Secret, {
    expiresIn: config.ACCESS_TOKEN_EXPIRY as ms.StringValue,
  });
};

// Generate RefreshToken
export const generateRefreshToken = async (_id: string): Promise<string> => {
  return await jwt.sign({ _id }, config.REFRESH_TOKEN_SECRET as Secret, {
    expiresIn: config.REFRESH_TOKEN_EXPIRY as ms.StringValue,
  });
};

// Verify Tokens
export const verifyToken = async (
  token: string,
  tokenName: "access" | "refresh" = "access",
): Promise<JwtPayload | string> => {
  const secret =
    tokenName == "access"
      ? config.ACCESS_TOKEN_SECRET
      : config.REFRESH_TOKEN_SECRET;
  return await jwt.verify(token, secret as Secret);
};

// Store Refresh Token in Redis
export const storeRefreshToken = async (userId: string, token: string) => {
  const expiry = Math.floor(
    ms(config.REFRESH_TOKEN_EXPIRY as ms.StringValue) / 1000,
  );

  const redisClient = await getRedisClient();
  redisClient.set(userId, token, "EX", expiry);
};

// Get Refresh Token from Redis
export const getRefreshToken = async (userId: string) => {
  const redisClient = await getRedisClient();
  return redisClient.get(userId);
};

// Delete Refresh Token from Redis
export const deleteRefreshToken = async (userId: string) => {
  const redisClient = await getRedisClient();
  await redisClient.del(userId);
};

/*
const jwtServices = {
  accessToken: async (payload: IAccessTokenPayload): Promise<string> => {
    return await jwt.sign(payload, config.ACCESS_TOKEN_SECRET as Secret, {
      expiresIn: config.ACCESS_TOKEN_EXPIRY as ms.StringValue,
    });
  },
  refreshToken: async (_id: string): Promise<string> => {
    return await jwt.sign({ _id }, config.REFRESH_TOKEN_SECRET as Secret, {
      expiresIn: config.REFRESH_TOKEN_EXPIRY as ms.StringValue,
    });
  },
  verifyToken: async (
    token: string,
    tokenName: "access" | "refresh" = "access",
  ): Promise<JwtPayload | string> => {
    const secret =
      tokenName == "access"
        ? config.ACCESS_TOKEN_SECRET
        : config.REFRESH_TOKEN_SECRET;
    return await jwt.verify(token, secret as Secret);
  },
  storeRefreshToken: async (userId: string, token: string) => {
    const redisClient = await getRedisClient();
    redisClient.set(userId, token);
  },
  getRefreshToken: async (userId: string) => {
    const redisClient = await getRedisClient();
    return redisClient.get(userId);
  },
  deleteRefreshToken: async (userId: string) => {
    const redisClient = await getRedisClient();
    await redisClient.del(userId);
  },
};

export default jwtServices;

*/
