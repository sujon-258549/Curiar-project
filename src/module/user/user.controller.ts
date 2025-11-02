import { Request, Response } from "express";
import { userServices } from "./user.services";


const createUser = async (req: Request, res: Response) => {
  const result = await userServices.registerUser(req.body);

  return res.status(201).json({
    success: true,
    message: "User created successfully",
    data: result,
  });
};


export const userController ={
    createUser
}