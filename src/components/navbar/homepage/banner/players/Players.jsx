
import { use, useState } from 'react';
import AvailablePlayers from './Available-Players/availablePlayers';
import SelectedPlayers from './Selected-Players/SelectedPlayers';
    
const Players = ({ playersPromise,setCoin,coin}) => {
    
    const players = use(playersPromise);
   
    const [selectedType,setSelectedType]=useState('Available');
   
    const[selectedPlayers,setSelectedPlayers]= useState([])
    return (
        <div className='container mx-auto'>
            <div className='flex justify-between mb-4 pt-4'>{selectedType==="Available"?<h2 className='font-bold'>Available Players</h2>:<h2 className='font-bold'>Selected Players {selectedPlayers.length}/{players.length}</h2>}<div className='flex gap-1.5'><button 
            onClick={()=>setSelectedType("Available")}
            className={`btn ${selectedType === "Available"?'bg-green-500':'bg-white'}`}>Available</button><button
            onClick={()=>setSelectedType("Selected")}
            className={`btn ${selectedType === "Selected"?'bg-green-500':'bg-white'}`}>Selected ({selectedPlayers.length})</button>
                </div></div>
            {selectedType==="Available"?<AvailablePlayers players={players} setCoin={setCoin} coin={coin} setSelectedPlayers={setSelectedPlayers} selectedPlayers={selectedPlayers}></AvailablePlayers>:<SelectedPlayers selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} coin={coin} setCoin={setCoin}></SelectedPlayers>}
        </div>
    );
};

export default Players;