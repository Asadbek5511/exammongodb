import {Router} from "express"

import controller from "../controller/payment.controller.js"
import { validate } from "../middleware/validate.js"
import payment from "../validation/payment.validation.js"

const router=Router()
router
    .post('/', validate(payment.create), controller.createPayment)
    .get('/', controller.findAll)
    .get('/:id', controller.findById)
    .patch('/:id', validate(payment.update), controller.updatePayment)
    .delete('/:id', controller.delete)

export default router;