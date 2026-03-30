import React from 'react';
import { MdDeleteOutline } from "react-icons/md";
import { IoMdPerson } from "react-icons/io";
import { GiConsoleController } from 'react-icons/gi';
const SelectedCard = ({player,handleDeleteSelectedPlayer}) => {
    return (
        <div>
          <div className='flex mb-2 justify-between p-3.5 border border-black rounded-md'>
                    <div className='flex gap-2  items-center '><img src={player.image} alt={player.name} className='w-24 rounded-md'/><div><p className='font-bold flex gap-1'><IoMdPerson /> {player.name}</p><p className='font-extralight text-gray-400'>{player.battingStyle}</p></div></div>
<button className='text-red-700 btn'onClick={()=>handleDeleteSelectedPlayer(player)}><MdDeleteOutline /></button>
                </div>  
        </div>
    );
};

export default SelectedCard;