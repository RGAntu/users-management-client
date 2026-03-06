import React, { use, useState } from 'react';

const Country = ({countryPromise}) => {
    const initialCountries = use(countryPromise)
    const [newCountry, setNewCountry] = useState(initialCountries);

    


    const handleCountry = (e) =>{
        e.preventDefault();

        const country = e.target.country.value;
        const capital = e.target.capital.value;
        const population = e.target.population.value;
        const newData = {country, capital, population}


        fetch("http://localhost:3000/country", {
            method: "POST", 
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(newData)
        })
        .then(res => res.json())
        .then(data => {
            const initialCountry = [...newCountry, data]
            setNewCountry(initialCountry)
            e.target.reset();
        })
    }
    return (
        <div>

           <form onSubmit={handleCountry}>
                <input type="text" name='country' /> <br />
                <input type="text" name='capital' /> <br />
                <input type="text" name='population' /> <br />
                <input type="submit" value="Add" />
            </form>


            <div>
                {
                newCountry.map((c, index) => {
                    return(
                        <div key={index}>
                    <h1>Country: {c.country}</h1>
                    <p>Population: {c.population}</p>
                    <p>Capital: {c.capital}</p>
                </div>
                    )
                }
                
                )
            }
            </div>

             
        </div>
    );
};

export default Country;