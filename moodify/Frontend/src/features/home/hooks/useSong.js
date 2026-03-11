import { getSong, uploadSong } from "../service/song.api"
import { Children, useContext } from "react"
import { SongContext } from "../components/song.context"

export const useSong =()=>{
    const context = useContext(SongContext)

    const{loading,setLoading,song,setSong,songs,setSongs} = context

    async function handleGetSong ({mood}){
        setLoading(true)
        const data = await getSong({mood})
        setSong(data.song[0])
        setSongs(data.song)
        setLoading(false) 

    }

      // 🎵 Upload Song
    async function handleUploadSong({ file, mood },setProgress) {

        setLoading(true)

        const data = await uploadSong({file , mood},setProgress)

        // new song ko playlist me add kar do
        setSongs([...songs, data.songs])

        setLoading(false)
    }

    return({loading,song,songs,handleGetSong,handleUploadSong})
}