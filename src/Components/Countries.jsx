import { useEffect } from "react";
import { useState } from "react";
import Country from "./Country/Country";
import './countries.css'

const Countries = () => {

    const [countries,setCountry]=useState([]);

    useEffect(()=>{
        fetch("https://restcountries.com/v3.1/all")
        .then(res => res.json())
        .then(data =>setCountry(data))
    },[])

    return (
        <div >
            <h4>Countries: {countries.length}</h4>
            <div className="country country-container">
            {
                countries.map(country => <Country country={country} key ={country.cca3}></Country>)
            }
            </div>

        </div>
    );
};

export default Countries;