import {Request,Response } from "express";
import md5 from"md5";
import Account from "../../models/accounts.model";
import { systemConfig } from "../../config/config";

//[GET]/admin/accounts
export const index = async (req:Request, res:Response) => {
    res.render("admin/pages/accounts/index",{
        pageTitle:"Danh sach tai khoan",
        
       });
}
//[GET]/admin/accounts/create
export const create = async (req:Request, res:Response) => {
    res.render("admin/pages/accounts/create",{
        pageTitle:"Them tai khoan",
        
       });
}
//[POST]/admin/accounts/create
export const createPost = async (req:Request, res:Response) => {
    let avatar = "";
    if(req.body.avatar){
        avatar=req.body.avatar[0];
    }
    const password=md5(req.body.password);
    console.log(password);
    const dataAccount = {
        fullName:req.body.fullname,
        email:req.body.email,
        password:req.body.password,
        phone:req.body.phone,
        status:req.body.status,
        avatar:avatar
    }
    const record = new Account(dataAccount);
    await record.save();
    res.redirect(`/${systemConfig.prefixAdmin}/accounts`);
}