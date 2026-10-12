import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
}

const userSchema: Schema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
});

// Bcrypt password before saving
userSchema.pre<IUser>('save', async function (next) {
    if (!this.isModified('password')) return next();
    // const hashedPassword = await bcrypt.hash(this.password, 10);
    // this.password = hashedPassword;
    next();
});

const User = mongoose.model<IUser>('User', userSchema);

export default User;
