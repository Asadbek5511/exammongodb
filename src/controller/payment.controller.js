import { BaseController } from "./base.controller.js";
import Payment from "../schemas/payment.schema.js";
import { ApiError } from "../utils/ApiError.js";
import { successRes} from "../utils/succes.reponse.js";
import { errorRes } from "../utils/reponse-error.js";

class PaymentController extends BaseController {
    constructor() {
        super(Payment, null);
    }

    createPayment = async (req, res) => {
        try {
            const data = await Payment.create(req.body);
            return successRes(res, data, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    }

    updatePayment = async (req, res) => {
        try {
            const id = req.params.id;
            const data = await Payment.findByIdAndUpdate(id, req.body, { new: true });
            if (!data) throw new ApiError("Not found", 404);

            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    }
}

export default new PaymentController();