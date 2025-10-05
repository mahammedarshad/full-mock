import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import EventDetails from "./components/EventDetails";
import CallToAction from "./components/CallToAction";
import Schedule from "./components/Schedule";
import Speakers from "./components/Speakers";

function App() {
  return (
    <div className="App">
      <Header />
      <EventDetails />
      <CallToAction />
      <Schedule />
      <Speakers />
      <Footer />
    </div>
  );
}

export default App;