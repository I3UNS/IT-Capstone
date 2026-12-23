import React, { useEffect, useState } from "react";
import Hero from "../components/Home/Hero";
import RecentlyAdded from "../components/Home/RecentAdded";
import Recommender from "../components/Recommender/Recommender";

const Home = () => {

    return (
        <div className="px-10 py-8 text-white bg-zinc-900">
            <Hero />
            <Recommender />
            <RecentlyAdded />
        </div>
    );
};

export default Home;