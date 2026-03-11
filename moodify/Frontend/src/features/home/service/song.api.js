import axios from "axios";


const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
})


export async function getSong({ mood }) {
    const response = await api.get("/api/songs?mood=" + mood)
    console.log(response)
    return response.data
}

export async function uploadSong({ file, mood }, setProgress) {

const formData = new FormData()

formData.append("song", file)
formData.append("mood", mood)

const response = await api.post("/api/songs/", formData, {

headers: {
"Content-Type": "multipart/form-data"
},

onUploadProgress: (progressEvent) => {

if (setProgress) {

const percent = Math.round(
(progressEvent.loaded * 100) / progressEvent.total
)

setProgress(percent)

}

}

})

return response.data

}