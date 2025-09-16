//Aplayer
const aplayer = document.querySelector("#aplayer")
console.log(aplayer);
if(aplayer){
    let dataSong = aplayer.getAttribute("data-song");
    dataSong = JSON.parse(dataSong);
    let dataSinger=aplayer.getAttribute("data-singer")
    dataSinger = JSON.parse(dataSinger);
const ap = new APlayer({
    container: aplayer,
    lrcType: 1,
    audio: [{
        name: dataSong.title,
        artist: dataSinger.fullName,
        url: dataSong.audio,
        cover: dataSong.avatar,
         lrc: dataSong.lyrics
        //  `[00:02.00] loi bai hat giay thu 2
        //  [00:04.00] loi bai hat giay thu 4
        //  [00:06.00] loi bai hat giay thu 6
        //  `
    }],
    autoplay:true
})
const avatar = document.querySelector(".inner-avatar img");
ap.on('play', function () {
    avatar.style.animationPlayState="running";
});
ap.on('pause', function () {
    avatar.style.animationPlayState="paused";
});
ap.on('ended', function () {
  const link = `/songs/listen/${dataSong._id}`;
        const option = {
            method:"PATCH"
        }
        fetch(link,option)
          .then(res=>res.json())
          .then(data=>{
           const elementListenSpan = document.querySelector(".singer-detail .inner-listen span");
           elementListenSpan.innerHTML=`${data.listen} lượt nghe`;
          })
});
};
//END Aplayer
//Button Like
const buttonLike = document.querySelector("[button-like]");
console.log(buttonLike);
if(buttonLike){
    buttonLike.addEventListener("click",()=>{
        const idSong = buttonLike.getAttribute("button-like");
        const isActive = buttonLike.classList.contains("active");
        const typeLike = isActive ?"dislike":"like";
        const link = `/songs/like/${typeLike}/${idSong}`;
        const option = {
            method:"PATCH"
        }
        fetch(link,option)
          .then(res=>res.json())
          .then(data=>{
            const span = document.querySelector("span");
            span.innerHTML = `${data.like} thich`;
            buttonLike.classList.toggle("active");
          })
    })
}
//End ButtonLike

//Button Favorite
const listbuttonFavorite = document.querySelectorAll("[button-favorite]");
if(listbuttonFavorite.length>0){
    listbuttonFavorite.forEach((buttonFavorite)=>{
        buttonFavorite.addEventListener("click",()=>{
            const idSong = buttonFavorite.getAttribute("button-favorite");
            const isActive = buttonFavorite.classList.contains("active");
            // console.log(isActive);
            const typeFavorite = isActive ?"unfavorite":"favorite";
            const link = `/songs/favorite/${typeFavorite}/${idSong}`;
            const option = {
                method:"PATCH"
            }
            fetch(link,option)
              .then(res=>res.json())
              .then(data=>{
                if(data.code == 200){
                    buttonFavorite.classList.toggle("active");
                }
              })
        })
    })
}
//End Favorite
//Search
const boxSearch = document.querySelector(".box-search");
if(boxSearch){
    const input = boxSearch.querySelector("input[name='keyword']");
    const boxSuggest = boxSearch.querySelector(".inner-suggest");
    input.addEventListener("keyup",()=>{
        const keyword = input.value;
        const link = `/search/suggest?keyword=${keyword}`;
        fetch(link)
          .then(res=>res.json())
          .then(data=>{
            const songs = data.songs;
            if(songs){
                boxSuggest.classList.add("show");
                const html=songs.map(song=>{
                  return `
                  <a href="/songs/detail/${song.slug}" class="inner-item">
                    <div class="inner-image">
                      <img src="${song.avatar}" alt="${song.title}" />
                    </div>
                    <div class="inner-info">
                      <div class="inner-title">${song.title}</div>
                      <div class="inner-singer">
                        <i class="fa-solid fa-microphone-lines"></i> ${song.infoSinger.fullName}
                      </div>
                    </div>
                  </a>
                `;
                })
                const boxList = boxSuggest.querySelector(".inner-list");
                boxList.innerHTML=html.join("");
            }
            else{
              boxSuggest.classList.remove("show");
            }
          })
    })
}
//End Search