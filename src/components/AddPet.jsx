import React, { useState } from "react";
import NavBar from "./NavBar";
import axios from "axios";

const AddPet = () => {
  const [input, changeInput] = useState({
    bookingId: "",
    petName: "",
    petType: "",
    breed: "",
    age: "",
    weight: "",
    vaccinationStatus: "",
    ownerName: "",
    ownerPhone: "",
    ownerEmail: "",
    checkInDate: "",
    checkOutDate: "",
    kennelNumber: "",
  });

  const inputHandler = (event) => {
    changeInput({
      ...input,
      [event.target.name]: event.target.value,
    });
  };

  const submitHandler = () => {
    console.log(input);

    axios
      .post("http://127.0.0.1:3000/add-pet", input)
      .then((response) => {
        alert("Pet Added Successfully");
        changeInput({
          bookingId: "",
          petName: "",
          petType: "",
          breed: "",
          age: "",
          weight: "",
          vaccinationStatus: "",
          ownerName: "",
          ownerPhone: "",
          ownerEmail: "",
          checkInDate: "",
          checkOutDate: "",
          kennelNumber: "",
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <>
      <NavBar />
      <div className="container mt-4">
        <div className="card shadow">
          <div className="card-header">
            <h3>Add Pet Boarding Record</h3>
          </div>

          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Booking ID</label>
                <input
                  type="text"
                  className="form-control"
                  name="bookingId"
                  value={input.bookingId}
                  onChange={inputHandler}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Pet Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="petName"
                  value={input.petName}
                  onChange={inputHandler}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Pet Type</label>
                <select
                  className="form-select"
                  name="petType"
                  value={input.petType}
                  onChange={inputHandler}
                >
                  <option value="">Select Pet Type</option>
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                  <option value="Bird">Bird</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label">Breed</label>
                <input
                  type="text"
                  className="form-control"
                  name="breed"
                  value={input.breed}
                  onChange={inputHandler}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Age</label>
                <input
                  type="text"
                  className="form-control"
                  name="age"
                  value={input.age}
                  onChange={inputHandler}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Weight</label>
                <input
                  type="text"
                  className="form-control"
                  name="weight"
                  value={input.weight}
                  onChange={inputHandler}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Vaccination Status</label>
                <select
                  className="form-select"
                  name="vaccinationStatus"
                  value={input.vaccinationStatus}
                  onChange={inputHandler}
                >
                  <option value="">Select Status</option>
                  <option value="Fully Vaccinated">Fully Vaccinated</option>
                  <option value="Partially Vaccinated">Partially Vaccinated</option>
                  <option value="Not Vaccinated">Not Vaccinated</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label">Owner Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="ownerName"
                  value={input.ownerName}
                  onChange={inputHandler}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Owner Phone</label>
                <input
                  type="tel"
                  className="form-control"
                  name="ownerPhone"
                  value={input.ownerPhone}
                  onChange={inputHandler}
                />
              </div>
              
              <div className="col-md-6">
                <label className="form-label">Owner Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="ownerEmail"
                  value={input.ownerEmail}
                  onChange={inputHandler}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Check-in Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="checkInDate"
                  value={input.checkInDate}
                  onChange={inputHandler}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Check-out Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="checkOutDate"
                  value={input.checkOutDate}
                  onChange={inputHandler}
                />
              </div>

              <div className="col-12">
                <label className="form-label">Kennel Number</label>
                <input
                  type="text"
                  className="form-control"
                  name="kennelNumber"
                  value={input.kennelNumber}
                  onChange={inputHandler}
                />
              </div>

              <div className="col-12 text-center mt-3">
                <button
                  className="btn btn-primary px-5"
                  onClick={submitHandler}
                >
                  Add Pet
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddPet;
