import {Router} from "express"


import groupRouter from "./group.route.js"
import paymentRouter from "./payment.route.js"
import studentRouter from "./student.route.js"
import courseRouter from "./course.route.js"
import teacherRouter from "./teacher.route.js"


const router=Router()
router
.use("/group",groupRouter)
.use("/course",courseRouter)
.use("/teacher",teacherRouter)
.use("/student",studentRouter)
.use("/payment",paymentRouter)

export default router;