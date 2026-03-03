import React, { use, useState } from "react";
import '../App.css' 

const Users = ({ userPromise }) => {
  const initialUsers = use(userPromise);
  const [users, setUsers] = useState(initialUsers)
  console.log(initialUsers);


  const handleAddUser = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const user = {name,email};
    console.log(user);

    // create user in the server
    fetch("http://localhost:3000/users", {
        method: "POST",
        headers:{
            "Content-type" : "application/json",
        },
        body: JSON.stringify(user)
    })
    .then(res => res.json())
    .then(data => {
        console.log("data after post", data);
        const newUsers = [...users, data];
        setUsers(newUsers)
        e.target.reset()
    })
   
  }
  return (
    <div>
        <form onSubmit={handleAddUser}>
            <input  className="w-[70px]"  type="text" name="name" /> <br />
            <input className="w-[70px]" type="email" name="email" id="" /> <br />
            <input className="button" type="submit" value="add user" />
        </form>
      <div>
        {users.map((user) => (
          <p key={user.id}>
            {user.name} : {user.email} 
          </p>
        ))}
      </div>
    </div>
  );
};

export default Users;
