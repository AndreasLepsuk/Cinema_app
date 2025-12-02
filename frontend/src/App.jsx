import {Routes, Route} from "react-router-dom";
import LandingPage from "./pages/Landing-page";
import MovieDetails from "./pages/Movie-details";
import TicketPurchase from "./pages/Ticket-purchase";
import Header from './components/Header'
import Tickets from "./pages/Tickets";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/purchase/:showId" element={<TicketPurchase />} />
        <Route path="/tickets" element={<Tickets />} />
      </Routes>
    </>
  )
}

export default App
