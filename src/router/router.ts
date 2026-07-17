import { Request } from "../core/request";
import { Response } from "../core/response";

export type NextFunction = () => void;
export type Handler = (req: Request, res: Response, next: NextFunction) => void;

// A route can be a specific path (GET /users) or a global middleware (app.use)
interface Route {
  method?: string; //If undefined, it rusn for ALL methods
  path?: string; //If undefined, it runs for ALL paths
  handler: Handler;
}

export class Router {
  private routes: Route[] = [];

  // Registering middleware and routes

  public use(handler: Handler) {
    this.routes.push({ handler });
  }

  public get(path: string, handler: Handler) {
    this.routes.push({ method: "GET", path, handler });
  }

  public post(path: string, handler: Handler) {
    this.routes.push({ method: "POST", path, handler });
  }

  // Middleware

  public handle(req: Request, res: Response) {
    let index = 0;

    const next = () => {
      // If there are no more routes
      if (index >= this.routes.length) {
        return res.status(404).send("Not Found");
      }

      const currentRoute = this.routes[index++]!;

      const methodMatches =
        !currentRoute.method || currentRoute.method === req.method;
      const pathMatches =
        !currentRoute.path || req.path.startsWith(currentRoute.path);

      if (methodMatches && pathMatches) {
        currentRoute?.handler(req, res, next);
      } else {
        next();
      }

      next();
    };
  }
}
