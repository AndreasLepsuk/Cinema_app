import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../api";

function useQuery() {
    return new URLSearchParams(useLocation().search);
}

export default function Tickets() {
    const query = useQuery();
    const emailFromQuery = query.get("email") || "";
    const [email, setEmail] = useState(emailFromQuery);
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchTickets = (targetEmail) => {
        if (!targetEmail) {
            setTickets([]);
            return;
        }
        setLoading(true);
        setError("");

        API.get("/tickets", {params: {email: targetEmail}})
            .then(res => {
                setTickets(res.data.tickets || []);
            })
            .catch(err => {
                console.error(err);
                setError("Couldnt load tickets");
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        if (emailFromQuery) {
            fetchTickets(emailFromQuery);
        }
    }, [emailFromQuery]);

    const handleSubmit = (e) => {
        e.preventDefault();
        fetchTickets(email);
    };

    return (
        <div className="page-container">
            <h2>My tickets</h2>

            <form onSubmit={handleSubmit}>
                <input 
                    type="email"
                    className="text-input"
                    placeholder="Enter your email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
                <button className="btn" type="submit">Find my tickets</button>
            </form>

            {loading && <p>Loading tickets...</p>}
            {error && <p style={{color: "red"}}>{error}</p>}

            {!loading && tickets.length === 0 && email && !error && (
                <p>No tickets found for {email}</p>
            )}

            {tickets.length > 0 && (
                <div className="ticket-list">
                    {tickets.map((t, idx) => (
                    <div key={idx} className="ticket-row">
                        <p>
                        <strong>Movie:</strong> {t.snapShot?.movieTitle || 'N/A'}
                        </p>
                        <p>
                        <strong>Cinema:</strong> {t.snapShot?.cinemaName || 'N/A'}
                        </p>
                        <p>
                        <strong>Start Time:</strong>{" "}
                        {t.show?.startTime
                            ? new Date(t.show.startTime).toLocaleString([], {
                                year: "numeric",
                                month: "2-digit",
                                day: "2-digit",
                                hour: "2-digit",
                                minute: "2-digit",
                            })
                            : "N/A"}
                        </p>
                        <p>
                        <strong>Ticket Type:</strong> {t.snapShot?.ticketTypeName || 'N/A'}
                        </p>
                        <p>
                        <strong>Total (wo VAT):</strong>{" "}
                        €{(t.snapShot?.priceExVat ?? 0).toFixed(2)}
                        </p>
                        <p>
                        <strong>VAT:</strong> {t.snapShot?.vatPercent ?? 0}%
                        </p>
                        <p>
                        <strong>Total (incl. VAT):</strong>{" "}
                        €{(t.snapShot?.totalWithVat ?? 0).toFixed(2)}
                        </p>
                    </div>
                    ))}
                </div>
            )}
        </div>
    )
}