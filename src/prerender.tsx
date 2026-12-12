import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router";
import { routes } from "./routes";
export { business, pages } from "./business";
export { projectPages } from "./projects";

const basename = import.meta.env.BASE_URL;
const handler = createStaticHandler(routes, { basename });

export async function render(path: string, origin: string) {
  const result = await handler.query(
    new Request(new URL(`${basename.replace(/\/$/, "")}${path}`, origin)),
  );
  if (result instanceof Response) throw new Error(`Cannot pre-render ${path}: ${result.status}`);
  const router = createStaticRouter(handler.dataRoutes, result);
  return renderToString(<StaticRouterProvider router={router} context={result} hydrate={false} />);
}
