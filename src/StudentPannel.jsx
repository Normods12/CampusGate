import React,{useState} from 'react';
import axios from 'axios';

function StudentPannel({add,token}){

    const [newPass,setNewPass] = useState({ reason : "",departureTime:""})

    function changeHandler(event){

        const {name,value} = event.target
        setNewPass( n => ({...n,[name]:value}))
        }

    function submitHandler(event){

        event.preventDefault();
        const config = { headers: { Authorization: `Bearer ${token}` } };
        axios.post(`http://localhost:8080/gatepass`,newPass,config)
        .then(response =>
            {
                add(response.data)
                alert("Added Successfully...!!")
                }
            )
        .catch(error => console.error("Error in Adding",error));
        }


    return(
        <div>
            <form onSubmit={submitHandler}>
                <input type="text" name="reason" value={newPass.reason} onChange={changeHandler} placeholder="Enter reason"/>
                <input type="text" name="departureTime" value={newPass.departureTime} onChange={changeHandler} placeholder="Enter departure Time" />
                <button type="submit">Add </button>
            </form>
            </div>

        )

    }

export default StudentPannel