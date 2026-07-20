import { UserModel } from "../models/user.model";

export const updateUserStreak = async (userId: string) => {
  const user = await UserModel.findById(userId);
  if (!user) return;

  const now = new Date();

  // Today's date (00:00:00)
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  // First login/activity
  if (!user.lastActiveDate) {
    user.streak = 1;
    user.lastActiveDate = now;
    await user.save();
    return;
  }

  // Last active day (00:00:00)
  const lastActive = new Date(user.lastActiveDate);
  lastActive.setHours(0, 0, 0, 0);

  const diffDays = Math.floor(
    (today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays === 0) {
    // Already active today
    return;
  }
  if (diffDays === 1) {
    // Consecutive day
    user.streak += 1;
  } else {
    // Missed one or more days
    user.streak = 1;
  }

  user.lastActiveDate = now;
  await user.save();
};