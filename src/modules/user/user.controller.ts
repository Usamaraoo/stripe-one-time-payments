import { Request, Response, NextFunction } from "express";
import { UserService } from "./user.service";

export class UserController {
  constructor(private readonly service = new UserService()) {}

  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log('check',req.body)
      const token = await this.service.register(
        req.body.email,
        req.body.password
      );
      res.status(201).json({ token });
    } catch (err) {
      next(err);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = await this.service.authenticate(
        req.body.email,
        req.body.password
      );
      res.json({ token });
    } catch (err) {
      next(err);
    }
  };
}
