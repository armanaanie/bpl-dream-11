import React from 'react';
import SelectedCard from '../../SelectedCard/SelectedCard';
const SelectedPlayers = ({ selectedPlayers, setSelectedPlayers,coin,setCoin }) => {
    console.log(selectedPlayers, "selectedPlayers")
    const handleDeleteSelectedPlayer =(player)=>{
        const filtredPlayer= selectedPlayers.filter(
          (selectedPlayers)=>selectedPlayers.name != player.name  
        )
        setSelectedPlayers(filtredPlayer);
        setCoin(coin + player.price)
console.log(filtredPlayer,"sele")
    }
    return (
        <div>
            {selectedPlayers.length===0?<div className='flex flex-col items-center p-10'><h2 className='font-bold'>No players selected yet </h2>
            <p className='font-light'>Go to available players for select player</p>
            </div>:
            selectedPlayers.map((player, ind) => {
                return (
                    <SelectedCard key={ind} player={player} handleDeleteSelectedPlayer={handleDeleteSelectedPlayer}></SelectedCard>
                );
})}
                </div>
                );
            };

            export default SelectedPlayers;