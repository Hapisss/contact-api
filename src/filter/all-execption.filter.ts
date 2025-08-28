import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from "@nestjs/common";
import { Prisma } from "@prisma/client";

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const res = ctx.getResponse()

    let status = 500
    let errorMessage = "Internal Server Error"

    if (exception instanceof HttpException) {
      status = exception.getStatus()
      const response = exception.getResponse()

      errorMessage = (Array.isArray((response as any).message) ? (response as any).message[0] : (response as any).message) || (typeof response === 'string' ? response : errorMessage)
    }

    else if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      if (exception.code === "P2002") {
        status = 400
        errorMessage = "Phone number already exist"
      } else if (exception.code === "P2025") {
        status = 404
        errorMessage = "Contact not found"
      } else {
        errorMessage = "Something went wrong"
      }
    }

    else if (exception instanceof Error) {
      errorMessage = exception.message
    }

    res.status(status).json({
      code: status,
      errorMessage
    })
  }
}