import { Router,Request,Response } from "express";
import multer from"multer";
const router=Router();
import * as controller from"../../controllers/admin/account.controller"
import * as uploadCloud from"../../middlewares/admin/uploadCloud.middleware"
import { createPost } from "../../validates/admin/accounts.validates";
const upload=multer();
router.get('/',controller.index);
router.get('/create',controller.create);
router.post('/create',upload.fields([
        { name: 'avatar', maxCount: 1 }, 
        { name: 'audio', maxCount: 1 }
    ]),
    uploadCloud.uploadFields,createPost,controller.createPost);

export const accountRoutes:Router= router;