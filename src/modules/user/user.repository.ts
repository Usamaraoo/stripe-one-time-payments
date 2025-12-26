import UserModel from "./user.model";

export class UserRepository {
    findById(id: string) {
        return UserModel.findById(id).lean();
    }

    findByEmail(email: string) {
        return UserModel.findOne({ email }).lean();
    }

    create(data: { email: string; password: string }) {
        return UserModel.create(data);
    }
}
