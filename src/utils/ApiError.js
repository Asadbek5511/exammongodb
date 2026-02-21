export class ApiError extends Error{
    constructor(message,statuscode){
        super(message),
        this.statuscode=statuscode
    }
}