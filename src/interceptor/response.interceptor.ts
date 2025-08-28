import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { map, Observable } from "rxjs";
import { RESPONSE_MESSAGE_KEY } from "../decorators/response-message.decorator";

@Injectable()
export class ResponseInterceptor implements NestInterceptor{

  constructor(private reflector: Reflector){}

  // Global success response
  intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
    const ctx = context.switchToHttp()
    const res = ctx.getResponse()
    const message = this.reflector.get(RESPONSE_MESSAGE_KEY, context.getHandler()) || 'Success'
    return next.handle().pipe(
      map((data) => ({
        code: res.statusCode,
        message,
        data
      }))
    )
  }
}