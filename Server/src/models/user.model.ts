import { Schema, model, Types } from "mongoose";

interface IUser {
  name: string;
  email: string;
  password: string;
  streak : Number;
  interviewList: Types.ObjectId[];
}

const userSchema = new Schema<IUser>({
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    streak : {
      type : Number,
      default : 0
    },
    interviewList: [
      {
        type: Schema.Types.ObjectId,
        ref: "Interview",
      },
    ],
  }, {timestamps: true,}
);

export const UserModel = model<IUser>("User", userSchema);