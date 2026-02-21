import { BaseController } from "./base.controller.js";
import Student from "../schemas/student.schema.js";
import { ApiError } from "../utils/ApiError.js";
import { successRes } from "../utils/succes.reponse.js";
import { errorRes } from "../utils/reponse-error.js";

class StudentController extends BaseController {
    constructor() {
        super(Student, "payments"); 
    }

    createStudent = async (req, res) => {
        try {
            const { phone } = req.body;
            const exists = await Student.findOne({ phone });
            if (exists) throw new ApiError("Student already exists", 409);

            const data = await Student.create(req.body);
            return successRes(res, data, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    }

    updateStudent = async (req, res) => {
        try {
            const id = req.params.id;
            const { phone } = req.body;

            if (phone) {
                const exists = await Student.findOne({ phone });
                if (exists && id !== exists._id.toString())
                    throw new ApiError("Student already exists", 409);
            }

            const data = await Student.findByIdAndUpdate(id, req.body, { new: true });
            if (!data) throw new ApiError("Not found", 404);

            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    }
}

export default new StudentController();