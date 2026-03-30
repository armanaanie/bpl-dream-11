
import { FaUser } from "react-icons/fa";
import { CiFlag1 } from "react-icons/ci";
import { useState } from 'react';
import {toast} from 'react-toastify';
const Card = ({ player, setCoin,coin,selectedPlayers,setSelectedPlayers }) => {
    const [isSelected, setIsSelected] = useState(false);
    const HandleCoin=()=>{
        let newCoin=coin-player.price;
        if(newCoin>=0){
            setCoin(coin-player.price)
        }
        else{
            toast.error(`you don't have enough coin to purchase ${player.name}` )
            return
        }
        toast.success(`${player.name} is selected `)
        setIsSelected(true);
        setSelectedPlayers([...selectedPlayers,player])

    }
    return (
        <div className="card bg-base-100 w-96 shadow-sm">
            <figure>
                <img className='w-auto 
                h-55'
                    src={player.image} />
            </figure>
            <div className="card-body">
                <h2 className="card-title">
                    <FaUser />{player.name}
                </h2>
                <div className='flex justify-between items-center'><div className='flex gap-1 text-gray-400'><CiFlag1 /><p>Bangladesh</p></div><div className="badge">{player.role}</div></div><div className="divider"></div>
                <div><p className='font-bold'>Ratings</p></div>
                <div className="card-actions justify-end"><p className='font-bold'>Bating-style</p>
                    <div className="badge">{player.battingStyle}</div> </div>
                <div className="card-actions justify-end"><p className='font-bold'>Price:</p>
                    <div className="badge">${player.price}</div></div>
                <div><button className="btn float-right" onClick={ HandleCoin}
                    disabled={isSelected}>{isSelected ? "Selected" : "Choose Player"}</button></div>

        </div>
            </div >
    );
};

export default Card;