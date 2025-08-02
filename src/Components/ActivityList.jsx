// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";

// const ActivityList = () => {
//   const [users, setUsers] = useState([]);
//   const [editingUser, setEditingUser] = useState(null);
//   const [editForm, setEditForm] = useState({
//     name: "",
//     age: "",
//     activityNames: "",
//   });

//   const fetchUsers = async () => {
//     try {
//       const response = await axios.get("http://localhost:8080/api/user/list");
//       setUsers(response.data);
//     } catch (error) {
//       console.error("Error fetching users:", error);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`http://localhost:8080/api/user/${id}`);
//       fetchUsers(); // Refresh after deletion
//     } catch (error) {
//       console.error("Error deleting user:", error);
//     }
//   };

//   const handleEdit = (user) => {
//     setEditingUser(user);
//     setEditForm({
//       name: user.name || "",
//       age: user.age || "",
//       activityNames: user.activities
//         ? user.activities.map((a) => a.activityNames).join(", ")
//         : "",
//     });
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setEditForm({ ...editForm, [name]: value });
//   };

//   const handleUpdate = async () => {
//     const updatedUser = {
//       name: editForm.name,
//       age: editForm.age,
//       activities: editForm.activityNames
//         .split(",")
//         .map((a, index) => ({
//           activityid: index + 1, // optional
//           activityNames: a.trim(),
//           description: "N/A",
//           dateofactivity: new Date().toISOString(),
//           durationMinutes: 0,
//         })),
//     };

//     try {
//       await axios.put(
//         `http://localhost:8080/api/user/${editingUser.id}`,
//         updatedUser
//       );
//       setEditingUser(null);
//       setEditForm({ name: "", age: "", activityNames: "" });
//       fetchUsers();
//     } catch (error) {
//       console.error("Error updating user:", error);
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h2>User Details</h2>
//       <table className="table table-bordered table-striped">
//         <thead className="thead-dark">
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Age</th>
//             <th>Activities</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.length === 0 ? (
//             <tr>
//               <td colSpan="5" className="text-center">
//                 No users found.
//               </td>
//             </tr>
//           ) : (
//             users.map((user) => (
//               <tr key={user.id}>
//                 <td>{user.id}</td>
//                 <td>{user.name}</td>
//                 <td>{user.age}</td>
//                 <td>
//                   {user.activities && user.activities.length > 0
//                     ? user.activities.map((a) => a.activityNames).join(", ")
//                     : "No activities"}
//                 </td>
//                 <td>
//                   <button
//                     className="btn btn-primary btn-sm mr-2"
//                     onClick={() => handleEdit(user)}
//                   >
//                     Edit
//                   </button>
//                   <button
//                     className="btn btn-danger btn-sm"
//                     onClick={() => handleDelete(user.id)}
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>

//       {editingUser && (
//         <div className="card p-3 mt-4">
//           <h4>Edit User</h4>
//           <div className="form-group">
//             <label>Name:</label>
//             <input
//               className="form-control"
//               type="text"
//               name="name"
//               value={editForm.name}
//               onChange={handleInputChange}
//             />
//           </div>
//           <div className="form-group">
//             <label>Age:</label>
//             <input
//               className="form-control"
//               type="number"
//               name="age"
//               value={editForm.age}
//               onChange={handleInputChange}
//             />
//           </div>
//           <div className="form-group">
//             <label>Activity Names (comma separated):</label>
//             <input
//               className="form-control"
//               type="text"
//               name="activityNames"
//               value={editForm.activityNames}
//               onChange={handleInputChange}
//             />
//           </div>
//           <button className="btn btn-success mt-2" onClick={handleUpdate}>
//             Update
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ActivityList;

import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import "bootstrap/dist/css/bootstrap.min.css";

const ActivityList = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    age: "",
    activityNames: "",
  });

  const navigate = useNavigate(); // Initialize navigate

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/user/list");
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/user/${id}`);
      fetchUsers(); // Refresh after deletion
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setEditForm({
      name: user.name || "",
      age: user.age || "",
      activityNames: user.activities
        ? user.activities.map((a) => a.activityNames).join(", ")
        : "",
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm({ ...editForm, [name]: value });
  };

  const handleUpdate = async () => {
    const updatedUser = {
      name: editForm.name,
      age: editForm.age,
      activities: editForm.activityNames
        .split(",")
        .map((a, index) => ({
          activityid: index + 1, // optional
          activityNames: a.trim(),
          description: "N/A",
          dateofactivity: new Date().toISOString(),
          durationMinutes: 0,
        })),
    };

    try {
      await axios.put(
        `http://localhost:8080/api/user/${editingUser.id}`,
        updatedUser
      );
      setEditingUser(null);
      setEditForm({ name: "", age: "", activityNames: "" });
      fetchUsers();
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  return (
    <div className="container mt-5">
      <h2>User Details</h2>

      <button
        className="btn btn-info mb-3"
        onClick={() => navigate("/user-activity")}
      >
        Go to User Activity
      </button>

      <table className="table table-bordered table-striped">
        <thead className="thead-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Activities</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center">
                No users found.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>
                  {user.activities && user.activities.length > 0
                    ? user.activities.map((a) => a.activityNames).join(", ")
                    : "No activities"}
                </td>
                <td>
                  <button
                    className="btn btn-primary btn-sm mr-2"
                    onClick={() => handleEdit(user)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {editingUser && (
        <div className="card p-3 mt-4">
          <h4>Edit User</h4>
          <div className="form-group">
            <label>Name:</label>
            <input
              className="form-control"
              type="text"
              name="name"
              value={editForm.name}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label>Age:</label>
            <input
              className="form-control"
              type="number"
              name="age"
              value={editForm.age}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label>Activity Names (comma separated):</label>
            <input
              className="form-control"
              type="text"
              name="activityNames"
              value={editForm.activityNames}
              onChange={handleInputChange}
            />
          </div>
          <button className="btn btn-success mt-2" onClick={handleUpdate}>
            Update
          </button>
        </div>
      )}
    </div>
  );
};

export default ActivityList;

