import { Router,Request,Response } from "express";
const router=Router();
import * as controller from"../../controllers/client/topic.controllers"

router.get('/',controller.topics);

export const topicRoutes:Router= router;