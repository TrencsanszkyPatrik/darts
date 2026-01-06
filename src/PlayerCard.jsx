import React from 'react'
import { Link } from 'react-router-dom'

function PlayerCard({name, birth_date, world_ch_won, profile_url, image_url}) {
    return (
        <div>
            <div class="card" style={{width: '18rem'}}>
                <img src={image_url} class="card-img-top" alt="..." />
                    <div class="card-body">
                        <h5 class="card-title">{name}</h5>
                        <p class="card-text">Születési dátum: {birth_date}</p>
                        <p class="card-text">Világbajnoki cím(ek): {world_ch_won}</p>
                        <p class="card-text">Profil URL : {<Link to={profile_url}>Katt ide</Link>} </p>
                        <a href="#" class="btn btn-primary">Go somewhere</a>
                    </div>
            </div>
        </div>
    )
}

export default PlayerCard