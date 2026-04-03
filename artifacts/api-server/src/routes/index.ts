import { Router, type IRouter } from "express";
import healthRouter from "./health";
import mediaProxyRouter from "./media-proxy";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/media", mediaProxyRouter);

export default router;
