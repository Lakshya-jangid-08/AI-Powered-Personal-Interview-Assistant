import { Schema, model, Types } from "mongoose";

interface ITopicSkill {
    rating: number;
    interviews: number;
    averageScore: number;
    highestScore: number;
}

interface SkillSection {
  overall: ITopicSkill;
  topics: Map<string, ITopicSkill>;
}

export interface ISkill {
  userId: Types.ObjectId;

  dsa: SkillSection;
  core: SkillSection;
  aptitude: SkillSection;
  communication: SkillSection;
}

const topicSkillSchema = new Schema({
        rating: {
            type: Number,
            default: null, // null until placement interview
        },

        interviews: {
            type: Number,
            default: 0,
        },

        averageScore: {
            type: Number,
            default: 0,
        },

        highestScore: {
            type: Number,
            default: 0,
        },
    }, { _id: false }
);

const skillSectionSchema = new Schema<SkillSection>({
    overall: {
      type: topicSkillSchema,
      default: () => ({}),
    },

    topics: {
      type: Map,
      of: topicSkillSchema,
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