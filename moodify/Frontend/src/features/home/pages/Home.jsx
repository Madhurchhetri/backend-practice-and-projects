import React, { useState } from 'react'
import FaceExpression from '../../expressions/components/FaceExpression'
import Player from '../components/Player'
import { useSong } from '../hooks/useSong'
import SidebarPlaylist from '../components/SidebarPlayList'
import './home.scss'

const Home = () => {

const { handleGetSong } = useSong()

const [detected,setDetected] = useState(false)

return (
<>
<div className='facePlaylist'>

<FaceExpression
onClick={(expression)=>{
handleGetSong({mood:expression})
setDetected(true)
}}
/>

{!detected ? (
<div className="detect-message">
Detect your mood to unlock playlist 🎧
</div>
) : (
<SidebarPlaylist/>
)}

</div>

<Player/>
</>
)

}

export default Home