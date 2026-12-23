import React, { useState } from "react";
import { Link, Links } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { useSelector } from "react-redux";
import logo from "../../assets/logo.png"

const Navbar = () => {

    const links = [
        {
            title: "Home",
            link: "/",
        },
        {
            title: "About Us",
            link: "/about-us",
        },
        {
            title: "Books",
            link: "/books",
        },
        {
            title: "Cart",
            link: "/cart",
        },
        {
            title: "Profile",
            link: "/profile",
        },
        {
            title: "Admin Profile",
            link: "/profile",
        },
        
    ];

    const isUserLoggedIn = useSelector((state) => state.auth.isLoggedIn );
    const role = useSelector((state) => state.auth.role );
    
    if(isUserLoggedIn === false){
        links.splice(3,3);
    }
    if(isUserLoggedIn === true && role === "user"){
        links.splice(-1,1)        
    }
    if(isUserLoggedIn === true && role === "admin"){
        links.splice(3,2)        
    }
    
    const [MobileNav, setMobileNav] = useState("hidden");

    return (
        <>
            <nav className="z-50 relative flex items-center justify-between px-8 py-4 tracking-wider text-white font-semibold bg-zinc-800">
            <Link 
                to="/" 
                className="flex items-center gap-2">
                <img 
                    className="me-4 h-20 invert"
                    src={logo} 
                    alt="bookbazaar-logo"
                />
                <h1 className="mt-4 text-2xl font-semibold">BookBazaar</h1>
            </Link>
            <div className="block md:flex items-center gap-4 nav-links-bookbazaar">
                <div className="md:flex gap-4 hidden">
                    { links.map(( items, i ) => (
                        <div className="flex items-center justify-center">
                            {items.title === "Profile" || items.title === "Admin Profile" ? (
                                <Link 
                                    to={items.link}
                                    className="px-4 py-1 border border-blue-500 hover:bg-blue-600 transition-all duration-300 rounded" 
                                    key = {i}
                                >
                                    {items.title}{" "} 
                                </Link>
                        ) : (
                                <Link 
                                    to={items.link}
                                    className="hover:text-blue-500 transition-all duration-300" 
                                    key = {i}
                                >
                                    {items.title}{" "} 
                                </Link>
                        )}
                        </div>
                    ))}
                </div>
                {isUserLoggedIn === false && (
                    <>
                    <div className="md:flex gap-4 hidden">
                        <Link 
                            to="/login" 
                            className="px-4 py-1 border border-blue-500 hover:bg-white hover:text-zinc-800 transition-all duration-300 rounded"
                        >
                            Login
                        </Link>
                        <Link
                            to="/signup" 
                            className="px-4 py-1 bg-blue-500 hover:bg-white hover:text-zinc-800 transition-all duration-300 rounded"
                        >
                            Sign Up
                        </Link>
                    </div>
                    </>
                )}
                <button 
                    className="block md:hidden text-white text-2xl hover:text-zinc-400" 
                    onClick={() => 
                        MobileNav === "hidden" ? setMobileNav("block") : setMobileNav("hidden")
                }>
                    <GiHamburgerMenu />
                </button>
            </div>
            </nav>

            <div className={`${MobileNav} z-40 absolute flex flex-col items-center justify-center mt-18 top-0 left-0 px-10 h-screen w-full bg-zinc-800`}>
                { links.map(( items, i ) => (
                        <Link to={items.link}
                            className="mb-8 text-white text-3xl font-semibold hover:text-blue-500 transition-all duration-300" 
                            key = {i}
                            onClick={() => 
                               MobileNav === "hidden" ? setMobileNav("block") : setMobileNav("hidden")
                            }
                        >
                            {items.title}{" "} 
                        </Link>
                        ))}
                    {isUserLoggedIn === false && (
                    <>
                    <Link 
                        to="/login" 
                        className={`${MobileNav} px-4 py-2 mb-8 text-white text-3xl font-semibold border border-blue-500 hover:bg-white hover:text-zinc-800 transition-all duration-300 rounded`}
                        onClick={() => 
                            MobileNav === "hidden" ? setMobileNav("block") : setMobileNav("hidden")
                        }
                    >
                        Login
                    </Link>
                    <Link
                        to="/signup" 
                        className={`${MobileNav} px-4 py-2 mb-8 text-white text-3xl font-semibold bg-blue-500 hover:bg-white hover:text-zinc-800 transition-all duration-300 rounded`}
                        onClick={() => 
                            MobileNav === "hidden" ? setMobileNav("block") : setMobileNav("hidden")
                        }
                    >
                        Sign Up
                    </Link>
                    </>
                )}
            </div>
        </>
    );
};

export default Navbar;
