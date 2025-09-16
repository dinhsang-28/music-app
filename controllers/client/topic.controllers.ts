import {Request,Response } from "express";
import Topic from "../../models/topics.modules";

//[GET]/Topics
export const topics = async (req:Request, res:Response) => {
    const topic = await Topic.find({
        deleted:false
    })
    // console.log(topic);
  res.render("client/pages/topics/index",{
    pageTitle:"chu de bai hat",
    topics:topic
  });
}
