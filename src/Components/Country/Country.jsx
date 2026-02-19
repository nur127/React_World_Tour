import { useState } from 'react';
import './Country.css'
const Country = ({country}) => {
    const [visited,setVisited] = useState(false)
    // console.log(country);
    const {name,flags,Population,area,cca3} =country;
    const {common} = name;
    const {png} = flags;

    const handleVisited = () =>{
        setVisited(!visited)
    }
    return (
        <div className={`country ${visited ? 'visited' : 'notvisi ted'}`}>
            <h3>Name {common}</h3>
            <img src={png} alt="" />
            <p>Population : {Population} </p>
            <h5>Area : {area}</h5>
            <p>Code : {cca3}</p>
            <button onClick={handleVisited}>{visited ?'Visit' : 'going'}</button>
            {
                visited ? 'I have Visited this country ' : 'I want to Visit' }
                {
                    ' '
                }
        </div>
    );
};

export default Country;