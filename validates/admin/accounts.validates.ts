import {NextFunction, Request,Response } from "express";
import { systemConfig } from "../../config/config";
export const createPost = (req:Request,res:Response,next:NextFunction)=>{
    if(!req.body.fullname){
        req.flash("error_msg",`Vui long nhap ho ten`);
         res.redirect(`/${systemConfig.prefixAdmin}/accounts/create`);
        return
    }
    if(!req.body.email){
        req.flash("error",`Vui long nhap email`);
        res.redirect(`/${systemConfig.prefixAdmin}/accounts/create`);
        return
    }
    if(!req.body.password){
        req.flash("error",`Vui long nhap password`);
        res.redirect(`/${systemConfig.prefixAdmin}/accounts/create`);
        return
    }
    next();
}