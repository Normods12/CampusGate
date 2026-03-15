import React,{useState} from 'react';
import axios from 'axios';

function WardenPannel({update,gatepass,token}){

    function updateHandler(event,pass){

        event.preventDefault();
        const action = event.target.value === "approve" ? "APPROVED" : "REJECTED";
                const payload = { status: action }; // Match your backend's 'Decide' request body
                const config = { headers: { Authorization: `Bearer ${token}` } };

        axios.put(`http://localhost:8080/gatepass/${pass.id}`,payload,config)
        .then(response =>
            {
                update(response.data)
                alert("UPDATED SUCCESSFULLY...!")
                }
            )
            .catch(error=> console.error("Error in Updating",error))
            }



    return(
         <div>
              <h1>Warden Pannel</h1>
                {gatepass.map(
                    pass =>
                    (
                        <div key={pass.id}>
                            <h2>   {pass.status} </h2>
                            <p> {pass.reason} </p>
                            <p> {pass.departureTime} </p>
                            <button name="approve" value="approve" onClick={(event)=> updateHandler(event,pass)}>Approve</button>
                            <button name="reject" value="reject" onClick={(event)=> updateHandler(event,pass)}>Reject</button>
                            </div>
                        )
                    )
                    }
                </div>

        )
    }
export default WardenPannel