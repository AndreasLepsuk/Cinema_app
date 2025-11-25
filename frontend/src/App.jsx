import {Routes, Route} from "react-router-dom";
import LandingPage from "./pages/Landing-page";
import MovieDetails from "./pages/Movie-details";
import TicketPurchase from "./pages/Ticket-purchase";
import Header from './components/Header'

function App() {
  return (
    <>
      <Header>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/buy/:showsId" element={<TicketPurchase />} />
        </Routes>
      </Header>
    </>
  )
}

export default App
