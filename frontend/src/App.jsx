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
          <Route path="/" element={} />
          <Route path="/" element={} />
          <Route path="/" element={} />
        </Routes>
      </Header>
    </>
  )
}

export default App
