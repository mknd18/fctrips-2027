import { Router } from "express";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import spec from "../openapi/spec";

const docsRouter = Router();

// Helmet's default policy moves every request to https, which breaks this page
// on http://localhost in Safari.
docsRouter.use(
  helmet.contentSecurityPolicy({
    directives: { upgradeInsecureRequests: null },
  }),
);

docsRouter.get("/openapi.json", (_req, res) => {
  res.json(spec);
});
docsRouter.use(
  "/",
  swaggerUi.serve,
  swaggerUi.setup(spec, {
    customSiteTitle: "FCTRIPS API",
    swaggerOptions: { docExpansion: "none", defaultModelsExpandDepth: 0 },
  }),
);

export default docsRouter;
