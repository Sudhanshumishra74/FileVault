
import type { Request, Response, NextFunction } from "express";
import ApiError from "../utils/ApiError.js";
import type {  ZodType } from "zod";

const validate = (schema: ZodType<unknown>) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const validator =  schema.safeParse(req.body);

      if(!validator.success){
         throw ApiError.badRequest(validator.error.issues[0]?.message ?? "Validation failed");
      }
      req.body = validator.data;
      next();
    }
}

    export default validate;
