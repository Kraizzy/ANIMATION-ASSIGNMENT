import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import {
  About,
  Experience,
  Contact,
  Feedbacks,
  Hero,
  Navbar,
  Tech,
  Works,
} from "./components";

const Home = () => (
  <div className="relative z-0 bg-primary">
    <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
      <Hero />
    </div>

    <About />
    <Experience />
    <Tech />
    <Works />
    <Feedbacks />
  </div>
);

const App = () => (
  <Router>
    <Navbar />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  </Router>
);

export default App;