import { Router } from "express";
import { userRouter } from "../module/user/user.router";

const router = Router();

const allRouter = [
  {
    path: "/register",
    router: userRouter,
  },
];

allRouter.forEach((routerIter) => {
  router.use(routerIter.path, routerIter.router);
});


export const mainRouter = router;