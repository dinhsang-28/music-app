import { Router,Request,Response } from "express";
const router=Router();
import * as controller from"../../controllers/client/songs.controller"

router.get('/:slugTopic',controller.list);
router.get('/detail/:slugSong',controller.detail);
router.patch('/like/:typeLike/:songId',controller.like);
router.patch('/favorite/:typeFavorite/:songId',controller.favorite);
router.patch('/listen/:songId',controller.listen);
export const songRoutes:Router= router;