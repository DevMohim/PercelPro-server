import { Request, Response } from "express";

export const getAllBranches = async (req : Request, res:Response) => {
  res.send({
    success: true,
    message: "Welcome to the PercelPro Branch API",
  });
};