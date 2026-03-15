import React,{useState,useEffect} from 'react';
import axios from 'axios'

function StudentList({allPass,token}){

const [stPass,setStPass]   = useState([]);

useEffect(()=>
{
    console.log("THE TOKEN IS: ", token);
    const config = { headers: { Authorization: `Bearer ${token}` } };
        axios.get(`http://localhost:8080/gatepass/user`,config)
        .then(
            response =>
            setStPass(response.data)
            )
        .catch(error => console.error("Error in retrieving",error))

},[]
      )




return(
    <div>
        {stPass.map(
            pass =>
            (
                <div key={pass.id}>
                    <h2>   {pass.status} </h2>
                    <p> {pass.reason} </p>
                    <p> {pass.departureTime} </p>

                    </div>
                )
            )
            }
        </div>

    )

    }

export default StudentList