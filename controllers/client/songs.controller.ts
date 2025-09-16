import {Request,Response } from "express";
import Topic from "../../models/topics.modules";
import Song from "../../models/song.models";
import Singer from "../../models/singer.models";
import FavoriteSong from "../../models/favorite-songs.models";

//[GET]/song/:slugTopic
export const list = async (req:Request, res:Response) => {
    // console.log(req.params.slugTopic);
    const topic = await Topic.findOne({
        slug:req.params.slugTopic,
        status:"active",
        deleted:false
    });
    // console.log(topic);
    const songs = await Song.find({
        topicId:topic.id,
        status:"active",
        // deleted:false
    }).select("avatar title slug singerId like")
    // console.log(songs);
    for(const song of songs){
        const infoSinger= await Singer.findOne({
            _id:song.singerId,
            status:"active",
            deleted:false
        })
        song["infoSinger"]=infoSinger
    }

    
  res.render("client/pages/songs/list",{
    pageTitle:topic.title,
    songs:songs
  });
}
//[GET]/detail/:slugSong
export const detail = async (req:Request, res:Response) => {
    const slugSong:string=req.params.slugSong;
    const song = await Song.findOne({
      slug:slugSong,
      status:"active"
    })
    // console.log(song.id);
    const singer = await Singer.findOne({
      _id:song.singerId,
      status:"active",
      deleted:false
    }).select("fullName")
    // console.log(singer);
    const topic = await Topic.findOne({
      _id:song.topicId,
      status:"active",
      deleted:false
    }).select("title")
    const favoriteSong = await FavoriteSong.findOne({
      songId:song.id
    })
    song["isFavoriSong"]=favoriteSong?true:false
    // console.log(topic);
    res.render("client/pages/songs/detail",{
        song:song,
        singer:singer,
        topic:topic  
    });
}
//[PATCH]/like/:typeLike/:songId
export const like = async (req:Request, res:Response) => {
  const songId = req.params.songId;
  const typeLike = req.params.typeLike;
  const song = await Song.findOne({
    _id:songId,
    status:"active"
  })
  const newLike:number = typeLike =="like"? song.like+1 :song.like-1;
  await Song.updateOne({
    _id:songId
  },{
    like:newLike
  })
  res.json({
    code:200,
    message:"thanh cong!",
    like:newLike
  })
}

//[PATCH]/favorite/:typeFavorite/:songId
export const favorite = async (req:Request, res:Response) => {
  const songId = req.params.songId;
  const typeFavorite = req.params.typeFavorite;
  switch (typeFavorite) {
    case "favorite":
      const exitsFavoriteSong = await FavoriteSong.findOne({
        songId:songId
      })
      if(!exitsFavoriteSong){
        const record = new FavoriteSong({
          // userId:""
          songId:songId
        })
        await record.save();
      }
      break;
    case "unfavorite":
      await FavoriteSong.deleteOne({
        songId:songId
      });
      break;
  
    default:
      break;
  }
  res.json({
    code:200,
    message:"thanh cong!",
  })
}

//[PATCH]/listen/:songId
export const listen = async (req:Request, res:Response) => {
  const songId = req.params.songId;
  const song = await Song.findOne({
    _id:songId,
    status:"active"
  })
  const listen:number = song.listen+1 ;
  await Song.updateOne({
    _id:songId
  },{
    listen:listen
  })
  const songNew = await Song.findOne({
    _id:songId
  })

  res.json({
    code:200,
    message:"thanh cong!",
    listen:songNew.listen
  })
}