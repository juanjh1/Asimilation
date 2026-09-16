import { MiddlewareFunction } from '../core/type';
import { GetMiddlewareI } from '../interfaces/add-middleware.interface';

export class Middleware implements GetMiddlewareI  {
  
  private middlewares: MiddlewareFunction[];

  constructor(){
    this.middlewares = [];
  }
  
  *getMiddleware(): Generator<MiddlewareFunction> {
     for (const middleware of this.middlewares){
        yield middleware;
     } 
  }
  
  add(middleware: MiddlewareFunction): void{
      this.middlewares.push(middleware);
  }
}
