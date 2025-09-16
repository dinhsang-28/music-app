import {Request,Response } from "express";
import FavoriteSong from "../../models/favorite-songs.models";
import Song from "../../models/song.models";
import Singer from "../../models/singer.models";

//[GET]/Topics
export const index = async (req:Request, res:Response) => {
  const favoriteSongs = await FavoriteSong.find({
    deleted:false
  })
  for(const item of favoriteSongs){
    const infoSong = await Song.findOne({
      _id:item.songId,
      status:"active"
    })
    const infoSinger = await Singer.findOne({
      _id:infoSong.singerId,
      status:"active",
      deleted:false
    })

    item["infoSong"]=infoSong;
    item["infoSinger"]=infoSinger;
  }
  // console.log(favoriteSongs)
    res.render("client/pages/favoriteSong/index",{
        pageTitle:"Bai Hat Yeu Thich",
        favoriteSongs:favoriteSongs
      });
}