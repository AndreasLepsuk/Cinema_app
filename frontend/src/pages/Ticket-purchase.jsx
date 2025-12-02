import { useState, useEffect } from "react";
import {useParams, useNavigate} from "react-router-dom"
import API from "../api";

export default function TicketPurchase() {
    const {showId} = useParams();
    const navigate = useNavigate();
    const [shows, setShows] = useState(null)
    const [ticketTypes, setTicketTypes] = useState([])
    const [email, setEmail] = useState("");
    const [selected, setSelected] = useState({});

    useEffect(() => {
        API.get(`/shows/${showId}`)
            .then(res => setShows(res.data))
            .catch(err => console.log(err));

        API.get("/tickettypes")
            .then(res => setTicketTypes(res.data))
            .catch(err => console.log(err));
    }, [showId]);

    const updateAmount = (id, amount) => {
        setSelected(prev => ({...prev, [id]: amount}));
    };

    const handlePurchase = () => {
        API.post(`/purchase`, {
            showId,
            email,
            tickets: selected
        }).then(
            navigate(`/tickets?email=${encodeURIComponent(email)}`)
        );
    };

    const totalAmount = ticketTypes.reduce((sum ,t) => {
        const quantity = selected[t._id] || 0;
        if (quantity <= 0) return sum;

        const priceIncVat = t.priceExVat + t.priceExVat * (t.vatPercent / 100);
        return sum + quantity * priceIncVat;
    }, 0);

    if (!shows) return <p>Loading...</p>

    return (
        <div className="page-container">
            <h2>Buy Tickets</h2>
            <p><strong>Movie:</strong>{shows.movie.title}</p>
            <p><strong>Cinema:</strong>{shows.cinema.name}</p>
            <p><strong>Start Time:</strong>{new Date(shows.startTime).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit'
                        })};
            </p>

            <h3>Select Tickets</h3>
            <div className="ticket-list">
                {ticketTypes.map(t => (
                    <div key={t._id} className="ticket-row">
                        <span>{t.name} - €{(t.priceExVat + t.priceExVat * (t.vatPercent / 100)).toFixed(2)}</span>
                        <span>{t.description}</span>
                        <input type="number" min="0" value={selected[t._id] || 0} onChange={e => updateAmount(t._id, Number(e.target.value))} />
                    </div>
                ))}
            </div>
            <h3>Order Summary</h3>
            <div>
                {totalAmount > 0 && (
                    <h3>Total: €{totalAmount.toFixed(2)}</h3>
                )}
            </div>

            <h3>Email</h3>
            <input type="email" className="text-input" placeholder="Enter Email" value={email} onChange={e => setEmail(e.target.value)} />

            <button className="btn" onClick={handlePurchase}>Confirm</button>
        </div>
    );
}