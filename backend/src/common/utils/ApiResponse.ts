import type { Response } from "express";

class ApiResponse {
 
  static ok(
    res: Response,
    message: string,
    data: unknown = null
  ) {
    return res.status(200).json({
      status: 200,
      message,
      data,
    });
  }

  static created(
    res: Response,
    message: string,
    data: unknown = null
  ) {
    return res.status(201).json({
      status: 201,
      message,
      data,
    });
  }

}
  



export default ApiResponse;