export default function Timetable({shows}) {

    if (!shows || shows.length === 0) return <p>No showtimes available</p>;

    return (
        <div className="timetable">
            {shows.map(s => (
                <div className="timetable-row" key={s._id}>
                    <div>
                        <strong>{s.cinema?.name}</strong>
                        <br />
                        {s.cinema.city} - {s.cinema.address}
                        <br />
                        Starts: {new Date(s.startTime).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit'
                        })};
                    </div>
                    <a href={`/purchase/${s._id}`} className="btn">Buy Tickets</a>
                </div>
            ))}
        </div>
    );
}