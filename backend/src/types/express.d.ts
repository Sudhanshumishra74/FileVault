import type { User } from "../common/db/schema/user.schema.js";

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

export {};