import  express  from "express";
import { authRoutes } from "./modules/auth/auth.routes.js";
import cookieParser from "cookie-parser";

 const app : express.Application = express();


 app.use(express.json());
 app.use(cookieParser());


app.use("/api/v1/auth", authRoutes);

 export default app;
