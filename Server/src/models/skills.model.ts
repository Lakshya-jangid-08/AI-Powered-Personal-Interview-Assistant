import { Schema, model, Types } from "mongoose";

interface SkillSection {
  overall: number;
  topics: Map<string, number>;
}

export interface ISkill {
  userId: Types.ObjectId;

  dsa: SkillSection;
  core: SkillSection;
  aptitude: SkillSection;
  communication: SkillSection;
}

const skillSectionSchema = new Schema<SkillSection>({
    overall: {
      type: Number,
      default: 0,
    },

    topics: {
      type: Map,
      of: Number,
      default: {},
    },
  },{_id: false}
);

const skillSchema = new Schema<ISkill>({
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    dsa: {
      type: skillSectionSchema,
      default: () => ({}),
    },

    core: {
      type: skillSectionSchema,
      default: () => ({}),
    },

    aptitude: {
      type: skillSectionSchema,
      default: () => ({}),
    },

    communication: {
      type: skillSectionSchema,
      default: () => ({}),
    },
  }, {timestamps: true}
);

export const SkillModel = model<ISkill>("Skill", skillSchema);