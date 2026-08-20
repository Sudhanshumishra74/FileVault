import  express  from "express";
import { authRoutes } from "./modules/auth/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import { folderRoutes } from "./modules/folder/folder.routes.js";
import { fileRoutes } from "./modules/file/file.routes.js";

 const app : express.Application = express();


 app.use(cors({
	origin: ["http://127.0.0.1:5173", "http://localhost:5173"],
	 credentials: true,
 }));

 app.use(express.json());
 app.use(cookieParser());


app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/folders", folderRoutes);
app.use("/api/v1/files", fileRoutes);

 export default app;
