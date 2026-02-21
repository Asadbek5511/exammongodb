import { Schema, model } from "mongoose";

const studentSchema = new Schema({
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    age: { type: Number, required: true, min: 10 },

    group: {
        type: Schema.Types.ObjectId,
        ref: "Group",
        required: true
    }

}, {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

studentSchema.virtual("payments", {
    ref: "Payment",
    localField: "_id",
    foreignField: "student"
});

export default model("Student", studentSchema);