import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'

function SinglePlayer() {
  const { id } = useParams()
  const [player, setPlayer] = useState(null)

  useEffect(() => {
    fetch(`https://darts.sulla.hu/darts/${id}`)
        .then(response => response.json())
        .then(data => {
            console.log(data)
            setPlayer(data)
        })
        .catch(error => {
            console.error('Error:', error)
        })
}, [id])

  if (!player) {
    return null
  }

  return (
    <div>   
        <div class="card" style={{width: '18rem'}}>
                <img src={player.image_url} class="card-img-top" alt="..." />
                    <div class="card-body">
                        <h5 class="card-title">{player.name}</h5>
                        <p class="card-text">Születési dátum: {player.birth_date}</p>
                        <p class="card-text">Világbajnoki cím(ek): {player.world_ch_won}</p>
                        <p class="card-text">Profil URL : {<Link to={player.profile_url}>Katt ide</Link>} </p>
                        <Link to={`/jatekosok`} class="btn btn-dark"> <i class="bi bi-arrow-left-circle-fill"> Vissza</i>  </Link>
                    </div>
            </div>
        </div>
  )
}

export default SinglePlayer