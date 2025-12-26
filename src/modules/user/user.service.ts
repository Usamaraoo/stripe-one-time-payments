import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserRepository } from "./user.repository";

export class UserService {
    constructor(private readonly repo = new UserRepository()) { }

    async register(email: string, password: string) {
        const existing = await this.repo.findByEmail(email);
        if (existing) throw new Error("USER_EXISTS");
        const passwordHash = await bcrypt.hash(password, 12);
        const user = await this.repo.create({ email, password: passwordHash });

        return this.issueToken(user.id, user.email);
    }

    async authenticate(email: string, password: string) {
        const user = await this.repo.findByEmail(email);
        if (!user) throw new Error("INVALID_CREDENTIALS");

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) throw new Error("INVALID_CREDENTIALS");

        return this.issueToken(user._id.toString(), user.email);
    }

    private issueToken(userId: string, email: string) {
        return jwt.sign({ id: userId, email }, process.env.JWT_SECRET!, {
            expiresIn: "22h"
        });
    }
}
