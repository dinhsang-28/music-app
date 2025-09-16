import { Router,Request,Response } from "express";
const router=Router();
import * as controller from"../../controllers/client/favoriteSong.controller"

router.get('/',controller.index);
export const favoriteSongRoutes:Router= router;