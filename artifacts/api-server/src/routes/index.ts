import { Router, type IRouter } from "express";
import healthRouter from "./health";
import mediaProxyRouter from "./media-proxy";
import aiRouter from "./ai";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/media", mediaProxyRouter);
router.use("/ai", aiRouter);

export default router;
