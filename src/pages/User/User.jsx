import React, { useState } from "react";

const User = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [users, setUsers] = useState([]);
  const [updatingUser, setEpdatingUser] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Number(age) < 0) {
      return alert("Yosh 0 dan katta bo'lishi kerak");
    }
    if (!name) {
      return alert("Ism kiriting");
    }
    if (!age) {
      return alert("Endi yosh kiriting");
    }

    if (updatingUser) {
      setUsers(
        users.map((user) =>
          user.id === updatingUser.id ? { id: user.id, name, age } : user
        )
      );
      setEpdatingUser(null);
    } else {
      setUsers([...users, { id: Date.now(), name, age: Number(age) }]);
    }
    setName("");
    setAge("");
  };

  const handleDelete = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const handleUpdate = (user) => {
    setName(user.name);
    setAge(user.age);
    setEpdatingUser(user);
  };

  const handleCancel = () => {
    setName("");
    setAge("");
    setEpdatingUser(null);
  };

  return (
    <div className="p-4  mt-6">
        <form onSubmit={handleSubmit} className="m-5 mx-auto grid max-w-3xl gap-3">
        <input
          type="text"
          placeholder="name"
          className="border p-1 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="age"
          className="border p-1 rounded"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button className="bg-green-400 text-white px-3 py-1 rounded cursor-pointer">
          {updatingUser ? "update" : "create"}
        </button>

        {updatingUser && (
          <button
            type="button"
            onClick={handleCancel}
            className="bg-gray-500 text-white px-3 py-1 rounded ml-2 cursor-pointer"
          >
            Cancel
          </button>
        )}
      </form>
      <div className="grid grid-cols-3 gap-5">
        {users.map((user) => (
          <div key={user.id} className="border text-black  p-3 mb-2 ">
            <h3>{user.name}</h3>
            <p>Age: {user.age}</p>
            <div className="flex items-center gap-2 mt-5">
              <button
                onClick={() => handleDelete(user.id)}
                className="bg-red-500 text-white px-2 py-1 mr-2 cursor-pointer"
              >
                Delete
              </button>
              <button
                onClick={() => handleUpdate(user)}
                className="bg-amber-500 text-white px-2 py-1 cursor-pointer"
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default User;
