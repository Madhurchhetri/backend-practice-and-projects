import React, { useState } from "react"
import './upload.scss'

import { useNavigate } from "react-router-dom"
import { useSong } from "../hooks/useSong"

const UploadSong = () => {
    const navigate = useNavigate()

const { handleUploadSong } = useSong()

const [mood,setMood] = useState("")
const [file,setFile] = useState(null)
const [uploading,setUploading] = useState(false)
const [progress,setProgress] = useState(0)
const [success,setSuccess] = useState(false)

const handleSubmit = async (e) => {

e.preventDefault()

setUploading(true)

await handleUploadSong(
{
mood,
file
},
(percent)=>{
setProgress(percent)
}
)

setUploading(false)
setSuccess(true)

setTimeout(()=>{
navigate('/moodify')
},1500)

}

return (
<div className="upload-container">
<form className="upload-form" onSubmit={handleSubmit}>
<h2>Upload Song</h2>
<select required onChange={(e)=>setMood(e.target.value)}>

<option value="">Select Mood</option>
<option value="happy">Happy</option>
<option value="sad">Sad</option>
<option value="surprised">Surprised</option>

</select>

<input
type="file"
accept="audio/mp3"
required
onChange={(e)=>setFile(e.target.files[0])}
/>

<button type="submit" disabled={uploading}>
{uploading ? "Uploading..." : "Upload"}
</button>

    {/* Progress Bar */}

{uploading && (
<div className="progress-container">

<div
className="progress-bar"
style={{width:`${progress}%`}}
></div>

<span>{progress}%</span>

</div>
)}

{/* Success */}

{success && <p className="success">Upload Successful 🎉</p>}
</form>
</div>

)

}

export default UploadSong