import Joi from "joi"

class courseValidation{
    create(){
        return Joi.object({
            title:Joi.string().required(),
            price:Joi.number().optional(),
            duration:Joi.number().optional()
        });
    }
    update(){
        return Joi.object({
            title:Joi.string().optional(),
            price:Joi.number().optional(),
            duration:Joi.number().optional()

        });
    }

}
export default new courseValidation();