import { BaseController } from "./base.controller.js";
import Course from "../schemas/course.schema.js";
import { ApiError } from "../utils/ApiError.js";
import { successRes} from "../utils/succes.reponse.js";
import { errorRes } from "../utils/reponse-error.js";

class CourseController extends BaseController {
    constructor() {
        super(Course, "groups");
    }

    createCourse = async (req, res) => {
        try {
            const { title } = req.body;
            const exists = await Course.findOne({ title });
            if (exists) throw new ApiError("Course already exists", 409);

            const data = await Course.create(req.body);
            return successRes(res, data, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    }

    updateCourse = async (req, res) => {
        try {
            const id = req.params.id;
            const { title } = req.body;

            if (title) {
                const exists = await Course.findOne({ title });
                if (exists && id !== exists._id.toString())
                    throw new ApiError("Course already exists", 409);
            }

            const data = await Course.findByIdAndUpdate(id, req.body, { new: true });
            if (!data) throw new ApiError("Not found", 404);

            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    }
}

export default new CourseController();