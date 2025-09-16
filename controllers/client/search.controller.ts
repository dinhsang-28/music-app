import {Request,Response } from "express";
import Topic from "../../models/topics.modules";
import Song from "../../models/song.models";
import Singer from "../../models/singer.models";
import { convertToSlug } from "../../helpers/convertToSlug";

//[GET]/search/:type
export const result = async (req:Request, res:Response) => {
    const type = req.params.type;
    const keyword:string = `${req.query.keyword}`;
    let newSongs=[];
    if(keyword){
        const keywordRegex = new RegExp(keyword,"i");
        // tao ra slug khong dau , co them dau - ngan cach
        const stringSlug = convertToSlug(keyword);
        console.log(stringSlug);
        const stringSlugRegex = new RegExp(stringSlug,"i");
        const songs = await Song.find({
            $or:[
                {title:keywordRegex},
                {slug:stringSlugRegex}
            ]
        });
        for(const item of songs){
            const infoSinger = await Singer.findOne({
                _id:item.singerId
            })
            newSongs.push({
                id:item.id,
                title:item.title,
                avatar:item.avatar,
                like:item.like,
                slug:item.slug,
                infoSinger:{
                    fullName:infoSinger.fullName   
                }
            })
        }
        // newSongs=songs;
    }
    switch (type) {
        case "result":
            res.render("client/pages/search/result",{
                pageTitle:`ket qua:${keyword}`,
                keyword:keyword,
                songs:newSongs
              });
            break;
        case "suggest":
            res.json({
                code:200,
                message:'thanh cong',
                songs:newSongs
            })
            break;
    
        default:
            break;
    }
}
