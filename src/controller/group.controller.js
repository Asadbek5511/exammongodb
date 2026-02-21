import { BaseController } from "./base.controller.js";
import Group from "../schemas/group.schema.js";
import { ApiError } from "../utils/ApiError.js";
import { successRes} from "../utils/succes.reponse.js";
import { errorRes } from "../utils/reponse-error.js";

class GroupController extends BaseController {
    constructor() {
        super(Group, "students");
    }

    createGroup = async (req, res) => {
        try {
            const { name } = req.body;
            const exists = await Group.findOne({ name });
            if (exists) throw new ApiError("Group already exists", 409);

            const data = await Group.create(req.body);
            return successRes(res, data, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    }

    updateGroup = async (req, res) => {
        try {
            const id = req.params.id;
            const { name } = req.body;

            if (name) {
                const exists = await Group.findOne({ name });
                if (exists && id !== exists._id.toString())
                    throw new ApiError("Group already exists", 409);
            }

            const data = await Group.findByIdAndUpdate(id, req.body, { new: true });
            if (!data) throw new ApiError("Not found", 404);

            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    }
}

export default new GroupController();