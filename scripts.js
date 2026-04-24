const api_url="https://69ebc17297482ad5c5280bca.mockapi.io/api";
//featching all the data
async function getdatas(){
    const response=await fetch(`${api_url}/Users`);
    const data= await response.json();
    console.log(data);
}

getdatas();

//featching a single user
async function getdata(id){
    const response=await fetch(`${api_url}/Users/${id}`);
    const data= await response.json();
    console.log(data);
}

getdata(5);


//post -- adding a new  user
async function adddata(value){
   const response=await fetch(`${api_url}/Users`,{
    method:"POST",
    headers:{
       "content-type" : "application/json"
    },
    body:JSON.stringify(value)
   });
   const data= await response.json();
    console.log(data);
}
const value={
    name:"nirmal",
    phone:9823333333333
}
adddata(value)



//updating the user data
async function updatedata(data,id) {
    const response=await fetch(`${api_url}/Users/${id}`,{
        method:"PUT",
        headers:{
            "content-type" : "application/json"
        },
        body:JSON.stringify(data)
    })
    
}

const data={
    name:"nimitha",
    phone:999999999999,
}
updatedata(data,8);




//DELETE
async function deletedata(id) {
    const response=await fetch(`${api_url}/Users/${id}`,{
        method:"DELETE",
        
    })
    
}
deletedata(7)