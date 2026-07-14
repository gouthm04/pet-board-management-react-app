import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import AddPet from './components/AddPet';
// import ViewPets from './components/ViewPets';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path="/" element={<AddPet />} /> */}
        {/* <Route path="/view" element={<ViewPets />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
