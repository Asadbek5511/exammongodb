import { BaseController } from "./base.controller.js";
import Teacher from "../schemas/teacher.schema.js";
import { ApiError } from "../utils/ApiError.js";
import { successRes } from "../utils/succes.reponse.js";
import { errorRes } from "../utils/reponse-error.js";

class TeacherController extends BaseController {
    constructor() {
        super(Teacher, "groups");
    }

    createTeacher = async (req, res) => {
        try {
            const { phone } = req.body;
            const exists = await Teacher.findOne({ phone });
            if (exists) throw new ApiError("Teacher already exists", 409);

            const data = await Teacher.create(req.body);
            return successRes(res, data, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    }

    updateTeacher = async (req, res) => {
        try {
            const id = req.params.id;
            const { phone } = req.body;

            if (phone) {
                const exists = await Teacher.findOne({ phone });
                if (exists && id !== exists._id.toString())
                    throw new ApiError("Teacher already exists", 409);
            }

            const data = await Teacher.findByIdAndUpdate(id, req.body, { new: true });
            if (!data) throw new ApiError("Not found", 404);

            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    }
}

export default new TeacherController();