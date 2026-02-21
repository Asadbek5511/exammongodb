import { Schema, model } from "mongoose";

const teacherSchema = new Schema({
    fullName: { type: String, required: true },
    phone: { type: String,  },
    specialty: { type: String, required: true }
}, {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

teacherSchema.virtual("groups", {
    ref: "Group",
    localField: "_id",
    foreignField: "teacher"
});

export default model("Teacher", teacherSchema);