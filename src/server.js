import http from "node:http";
import { routes } from "./routes/route.js";
import { json } from "./middlewares/json.js";
import { extractQueryParams } from "./utils/extract-query-params.js";
import { csv_parse } from "./middlewares/csv.js";

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  const contentType = req.headers["content-type"] || "";

  if (contentType.includes("multipart/form-data")) await csv_parse(req, res);
  else await json(req, res);

  const route = routes.find((route) => {
    return route.method === method && route.path.test(url);
  });

  if (route) {
    const routeParams = req.url.match(route.path);
    const { query, ...params } = routeParams.groups;

    req.params = params;
    req.query = query ? extractQueryParams(query) : {};

    return route.handler(req, res);
  }

  res.statusCode(404).end("Not Found");
});

server.listen(3333, "localhost", () => {
  console.log("Server is running on http://localhost:3333");
});
