import React from 'react';
import DoubleDollar from "../../assets/DoubleDollar.png"
import logo from "../../assets/logo.png"

const Navbar = ({coin}) => {
    return (


        <div className="navbar bg-base-100 shadow-sm text-green-500 flex justify-between container mx-auto">
            <div className="">

                <img src={logo} alt="" />
            </div>
            <div className="flex">
                <ul className="menu menu-horizontal px-1">
                    <li><a>Home</a></li>
                    <li>
                        <a>Feature</a>
                    </li>
                    <li><a>Team</a></li><li><a>Scedule</a></li>
                </ul>


                <a className="btn text-green-500">{coin} coin <img src={DoubleDollar} alt="" /></a>
            </div>
        </div>

    );
};

export default Navbar;