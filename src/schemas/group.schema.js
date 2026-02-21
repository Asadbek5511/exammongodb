import { Schema, model } from "mongoose";

const groupSchema = new Schema({
    name: { type: String, required: true },

    course: {
        type: Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },

    teacher: {
        type: Schema.Types.ObjectId,
        ref: "Teacher",
        required: true
    },

    startDate: { type: Date, required: true },
    isActive: { type: Boolean, default: true }

}, {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

groupSchema.virtual("students", {
    ref: "Student",
    localField: "_id",
    foreignField: "group"
});

export default model("Group", groupSchema);