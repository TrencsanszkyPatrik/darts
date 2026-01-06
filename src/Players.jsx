import React, { useEffect, useState } from 'react'
import PlayerCard from './PlayerCard'

function Players() {

    const [players, setPlayers] = useState([])

    useEffect(() => {
        fetch('https://darts.sulla.hu/darts')
            .then(response => response.json())
            .then(data => {
                setPlayers(data)
            })
            .catch(error => {
                console.error('Error:', error)
            })
    }, [])

    return (

        <div class="container">
            <div class="row row-cols-1 row-cols-md-3 g-4">
                {players.map(player => (
                    <div class="col-md-3">
                        <PlayerCard key={player.id}
                            id={player.id}
                            name={player.name}
                            birth_date={player.birth_date}
                            world_ch_won={player.world_ch_won}
                            profile_url={player.profile_url}
                            image_url={player.image_url} />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Players