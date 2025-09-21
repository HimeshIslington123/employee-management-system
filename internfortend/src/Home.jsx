import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

const Home = () => {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [number, setNumber] = useState("");
  const [email, setEmail] = useState("");
  const [alldata, setData] = useState([]);
  const [editUser, setUser] = useState(null);
  const [error, seterror] = useState("");
  const [sucess, setsucess] = useState("");

  const formvalidate = () => {


    
    if (!name || !location || !number || !email) {
      seterror("Dont leave input empty");
      return false;
    }

    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!nameRegex.test(name)) {
      seterror("Enter only alphabet");
      return false;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(number)) {
      seterror("Enter 10 number only");
      return false;
    }

    seterror(""); 
    return true;
  };

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get("http://localhost:4000/getall");
        setData(res.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetch();
  }, []);

  const resetForm = () => {
    setName("");
    setLocation("");
    setNumber("");
    setEmail("");
    setUser(null);
    seterror("");
  };

  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
      setEmail(editUser.email);
      setNumber(editUser.number);
      setLocation(editUser.location);
      seterror("");
    }
  }, [editUser]);


  useEffect(() => {
  if (sucess) {
    const progress=document.querySelector(".toast-progress");
    if(progress){
      progress.style.width="100%";
    }
    const timer = setTimeout(() => {
      setsucess("");
      if(progress){
      progress.style.width="0%";
    }
    }, 4000);

    
    return () => clearTimeout(timer);
  }
}, [sucess]);



  // CREATE
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!formvalidate()) return;

    try {
      await axios.post("http://localhost:4000/register", {
        name,
        location,
        number,
        email,
      });
      setsucess("Employee created successfully!");
      resetForm();
      const refreshed = await axios.get("http://localhost:4000/getall");
      setData(refreshed.data);
    } catch (error) {
      console.error(error);
      alert("Error in creating user");
    }
  };

  // UPDATE
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!formvalidate()) return;

    try {
      await axios.put(`http://localhost:4000/update/${editUser._id}`, {
        name,
        location,
        number,
        email,
      });
      setsucess("Employee updated successfully!");
      resetForm();
      const refreshed = await axios.get("http://localhost:4000/getall");
      setData(refreshed.data);
    } catch (error) {
      console.error(error);
      setsucess("Error in updating user");
    }
  };

  // DELETE
  const handleDelete = async (e, id) => {
    e.preventDefault();
    try {
      await axios.delete("http://localhost:4000/delete", { data: { id } });
      setsucess("Employee deleted successfully!");
      const refreshed = await axios.get("http://localhost:4000/getall");
      setData(refreshed.data);
    } catch (error) {
      console.error(error);
      alert("Error in deleting user");
    }
  };

  const cancel = (e) => {
    e.preventDefault();
    resetForm();
  };

  return (
    <>
   
      {sucess && (
        <div
          className="toast position-fixed top-0 end-0 m-3 show"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
          style={{ zIndex: 9999 }}
        >
          <div className="toast-header">
            <strong className="me-auto">Message</strong>
            <small>just now</small>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={() => setsucess("")}
            ></button>
          </div>
          <div className="toast-body">{sucess}</div>

           <div
      className="toast-progress show bg-success"
      style={{
        height: "5px",
        width: "0%",
        transition:"width linear 4s"
       
      }}
    ></div>

        </div>
      )}

      {/* Modal */}
      <div
        className="modal fade"
        id="createModal"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabIndex="-1"
        aria-labelledby="createModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="createModalLabel">
                {editUser ? "Update Employee" : "Create Employee"}
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={resetForm}
              ></button>
            </div>
            <div className="modal-body">
              {error && (
                <div
                  className="toast mb-3 bg-danger w-100 show align-items-center text-white border-0"
                  data-bs-delay="3000"
                  role="alert"
                  aria-live="assertive"
                  aria-atomic="true"
                >
                  <div className="d-flex">
                    <div className="toast-body text-white">{error}</div>
                    <button
                      type="button"
                      className="btn-close btn-close-white me-2 m-auto"
                      data-bs-dismiss="toast"
                      aria-label="Close"
                    ></button>
                  </div>
                </div>
              )}

              <form className="d-flex flex-column gap-2">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  className="form-control"
                  placeholder="Enter Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <label htmlFor="location">Location</label>
                <input
                  id="location"
                  className="form-control"
                  placeholder="Enter Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />

                <label htmlFor="number">Number</label>
                <input
                  id="number"
                  className="form-control"
                  placeholder="Enter Number"
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                />

                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  className="form-control"
                  placeholder="Enter Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </form>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
                onClick={resetForm}
              >
                Close
              </button>
              {editUser ? (
                <button
                  type="button"
                  className="btn btn-warning"
                  onClick={handleUpdate}
                >
                  Update
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={handleCreate}
                >
                  Create
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

    
      <div className="mt-4 d-flex flex-column justify-content-center align-items-center">
        <div className="mb-3 d-flex justify-content-between align-items-center gap-5 w-75">
          <h3 className="fw-light fs-3">Employees Table</h3>
          <p className="fw-light fs-4 bg-dark border p-1 rounded border-dark text-white">
            Total user: {alldata.length}
          </p>
          <button
            type="button"
            className="btn btn-success d-flex gap-2 justify-content-center align-items-center my-3"
            onClick={resetForm}
            data-bs-toggle="modal"
            data-bs-target="#createModal"
          >
            <i className="bi bi-plus-circle fs-4"></i>
          </button>
        </div>

        <table className="w-75 table table-hover table-bordered table-responsive">
          <thead>
            <tr>
              <th>SN</th>
              <th>Name</th>
              <th>Location</th>
              <th>Number</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {alldata.map((user, i) => (
              <tr key={user._id}>
                <td>{i + 1}</td>
                <td>{user.name}</td>
                <td>{user.location}</td>
                <td>{user.number}</td>
                <td>{user.email}</td>
                <td className="d-flex gap-2">
                  <button
                    type="button"
                    onClick={() => setUser(user)}
                    className="btn btn-warning"
                    data-bs-toggle="modal"
                    data-bs-target="#createModal"
                  >
                    <i className="bi bi-pencil-square fs-5"></i>
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={(e) => handleDelete(e, user._id)}
                  >
                    <i className="bi bi-trash fs-5"></i>
                  </button>
                </td>
              </tr>
            ))}

            {(name || location || number || email) && !editUser && (
              <tr>
                <td>{alldata.length + 1}</td>
                <td>{name}</td>
                <td>{location}</td>
                <td>{number}</td>
                <td>{email}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Home;
