import React, { useEffect, useState } from "react";
import axios from "axios";
import NavBar from "./NavBar";

const ViewPets = () => {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:3000/view-pets")
      .then((response) => {
        setPets(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div>
      <NavBar />
      <div className="container-fluid px-4 mt-4">
        <div className="row">
          <div className="col-12">
            <table className="table table-hover">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Booking ID</th>
                  <th>Pet Name</th>
                  <th>Pet Type</th>
                  <th>Breed</th>
                  <th>Age</th>
                  <th>Weight</th>
                  <th>Vaccination Status</th>
                  <th>Owner Name</th>
                  <th>Owner Phone</th>
                  <th>Owner Email</th>
                  <th>Check-in Date</th>
                  <th>Check-out Date</th>
                  <th>Kennel Number</th>
                </tr>
              </thead>
              <tbody>
                {pets.map((pet, index) => (
                  <tr key={pet._id || index}>
                    <td>{index + 1}</td>
                    <td>{pet.bookingId}</td>
                    <td>{pet.petName}</td>
                    <td>{pet.petType}</td>
                    <td>{pet.breed}</td>
                    <td>{pet.age}</td>
                    <td>{pet.weight}</td>
                    <td>{pet.vaccinationStatus}</td>
                    <td>{pet.ownerName}</td>
                    <td>{pet.ownerPhone}</td>
                    <td>{pet.ownerEmail}</td>
                    <td>{pet.checkInDate}</td>
                    <td>{pet.checkOutDate}</td>
                    <td>{pet.kennelNumber}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewPets;
