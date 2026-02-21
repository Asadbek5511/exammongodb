import Joi from "joi";

class PaymentValidation {
    create() {
        return Joi.object({
            student: Joi.string().required(),
            amount: Joi.number().required(),
            date: Joi.date().optional()
        });
    }

    update() {
        return Joi.object({
            student: Joi.string().optional(),
            amount: Joi.number().optional(),
            date: Joi.date().optional()
        });
    }
}

export default new PaymentValidation();