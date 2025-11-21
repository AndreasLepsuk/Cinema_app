import { useState, useEffect } from "react";
import {useParams, useNavigate} from "react-router-dom"
import axios from "axios";
import { useEffect } from "react";
import API from "../api";

export default function TicketPurchase() {
    const {showsId} = useParams();
    const [shows, setShows] = useState(null)
    const [ticketTypes, setTicketTypes] = useState([])
    const [email, setEmail] = useState("");
    const [selected, setSelected] = useState({});

    useEffect(() => {
        axios.get(`${API}/shows/${showsId}`)
            .then(res => setShows(res.data))
            .ctach(err => console.log(err));

        axios.get(`${API}/tickettypes`)
            .then(res => setTicketTypes(res.data))
            .catch(err => console.log(err));
    }, [showsId]);

    const updateAmount = (id, amount) => {
        setSelected(prev => ({...prev, [id]: amount}));
    };

    const handlePurchase = () => {
        axios.post(`${API}/purchase`, {
            showsId,
            email,
            tickets: selected
        }).then(() => alert("Tickets purchased!"));
    };

    if (!shows) return <p>Loading...</p>

    return (
        <div className="page-container">
            <h2>Buy Tickets</h2>
            <p><strong>Movie:</strong>{shows.movie.title}</p>
            <p><strong>Cinema:</strong>{shows.cinema.name}</p>
            <p><strong>Start Time:</strong>{new Date(shows.startTime).toLocaleDateString()}</p>

            <h3>Select Tickets</h3>
            <div className="ticket-list">
                {ticketTypes.map(t => (
                    <div key={t._id} className="ticket-row">
                        <span>{t.name} - €{t.totalWithVat.toFixed(2)}</span>
                        <span>{t.description}</span>
                        <input type="number" min="0" value={selected[t._id] || 0} onChange={e => updateAmount(t._id, Number(e.target.value))} />
                    </div>
                ))}
            </div>

            <h3>Email</h3>
            <input type="email" className="text-input" placeholder="Enter Email" value={email} onChange={e => setEmail(e.target.value)} />

            <button className="btn" onClick={handlePurchase}>Confirm</button>
        </div>
    );
}