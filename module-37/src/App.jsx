import React from "react";
import Counter from "./Counter";
import Batsman from "./Batsman";
import Users from "./Users";
import { Suspense } from "react";
import Friends from "./Friends";
import Friend from "./Friend";
import Products from "./Products";

// const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users").then(
//   (res) => res.json()
// );

// const fetchFriends = async () => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/users");
//   return res.json();
// };

const App = () => {
  // const friendsPromise = fetchFriends();
  // function handleclick() {
  //   alert("clicked");
  // }
  // const handleClick = () => {
  //   alert("click2");
  // };
  // const handleAdd = (num) => {};

  return (
    <div>
      <h1>Udoy Kumar React Practice</h1>
      <Products />
      {/* <Suspense flassback={<h3>loading..</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense> */}
      {/* <Suspense fallback={<h3>friends are comming for treat</h3>}>
        <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense> */}
      {/* <Counter />
      <Batsman /> */}
      {/* <button onClick={handleClick}>click me</button>
      <button onClick={() => alert("click4")}>click me</button>
      <button onClick={() => handleAdd(7)}>click</button> */}
    </div>
  );
};

export default App;
