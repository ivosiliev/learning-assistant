import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import profileRouter from "./profile";
import openaiRouter from "./openai";
import testsRouter from "./tests";
import subscriptionRouter from "./subscription";
import stripeRouter from "./stripe";
import coinsRouter from "./coins";
import shopRouter from "./shop";
import escapeRoomsRouter from "./escape-rooms";
import nvoBelRouter from "./nvo-bel";
import customTestRouter from "./custom-test";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(profileRouter);
router.use("/openai", openaiRouter);
router.use("/tests", testsRouter);
router.use(subscriptionRouter);
router.use(stripeRouter);
router.use(coinsRouter);
router.use(shopRouter);
router.use(escapeRoomsRouter);
router.use("/nvo-bel", nvoBelRouter);
router.use("/custom-test", customTestRouter);

export default router;
