import {Request,Response } from "express";
import Topic from "../../models/topics.modules";

//[GET]/admin/topics
export const index = async (req:Request, res:Response) => {
    const topics = await Topic.find({
            deleted:false
        })
        // console.log(topics);
    res.render("admin/pages/topics/index",{
       pageTitle:"Quan ly chu de",
       topics:topics
      });
}