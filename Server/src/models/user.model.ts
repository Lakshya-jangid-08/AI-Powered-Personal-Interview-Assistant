import { Schema, model, Types } from "mongoose";

interface IUser {
  name: string;
  email: string;
  password: string;
  streak : number;
  rating : number;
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
    rating : {
      type : Number,
      default : 1000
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