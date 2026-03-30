import React from 'react';

import Card from './card/card';
const AvailablePlayers = ({ players ,setCoin,coin,setSelectedPlayers,selectedPlayers}) => {
    
    return (<div>
        <div className='grid grid-col-1 justify-center md:grid-cols-3 gap-3.5'>{players.map((player,ind) => {
            
            return( <Card key={ind}player={player} setCoin={setCoin} coin={coin} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></Card>)
        })}</div>

    </div>
    );
};

export default AvailablePlayers;