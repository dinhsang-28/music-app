//Upload Image Preview
const uploadImage=document.querySelector("[upload-image]");
if(uploadImage){
    const uploadImageInuput=document.querySelector("[upload-image-input]");
    const uploadImagePreview=document.querySelector("[upload-image-preview]");
    // const deleteImagePreview=document.querySelector("[delete-image-preview]");
    uploadImageInuput.addEventListener("change",(e)=>{
        const file=e.target.files[0];
        if(file){
            uploadImagePreview.src=URL.createObjectURL(file);
            // uploadImageInuput.getElementsByClassName.add("btn-deletedNone");
        }
    })
    // deleteImagePreview.addEventListener("click",(e)=>{     
    //         uploadImageInuput.value="";
    //         uploadImagePreview.src="";

    // })
}

//END Upload Image Preview

//Upload Audio Preview
const uploadAudio=document.querySelector("[upload-audio]");
if(uploadAudio){
    const uploadAudioInuput=uploadAudio.querySelector("[upload-audio-input]");
    const uploadAudioPlay=uploadAudio.querySelector("[upload-audio-play]");
    const source=uploadAudio.querySelector("source");
    // const deleteImagePreview=document.querySelector("[delete-image-preview]");
    uploadAudioInuput.addEventListener("change",(e)=>{
        // const file=e.target.files[0];
        if(e.target.files.length){
            const audio = URL.createObjectURL(e.target.files[0])
            source.src=audio
            uploadAudioPlay.load();
            // uploadImageInuput.getElementsByClassName.add("btn-deletedNone");
        }
    })
    // deleteImagePreview.addEventListener("click",(e)=>{     
    //         uploadImageInuput.value="";
    //         uploadImagePreview.src="";

    // })
}

//END Upload Image Preview

//delete item
const buttonDelete =document.querySelectorAll("[button-delete]");
if(buttonDelete.length>0){
    const formDeleteItem=document.querySelector("#form-delete-id");
    const patch=formDeleteItem.getAttribute("data-path");
    buttonDelete.forEach(button => {
        button.addEventListener("click",()=>{
            const isconfirm=confirm("Bạn có chắc chắn muốn xoá?");
            if(isconfirm){
                const id=button.getAttribute("data-id");
                const action=`${patch}/${id}?_method=DELETE`;
                console.log(action);
                formDeleteItem.action=action;
                formDeleteItem.submit();
            }
        })
    })
}
//END delete item