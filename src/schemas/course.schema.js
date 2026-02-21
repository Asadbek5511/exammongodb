import { Schema, model } from "mongoose";

const courseSchema = new Schema({
    title: { type: String, required: true },
    price: { type: Number, required: true  },
    duration: { type: Number, required: true } 
}, {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

courseSchema.virtual("groups", {
    ref: "Group",
    localField: "_id",
    foreignField: "course"
});

export default model("Course", courseSchema);