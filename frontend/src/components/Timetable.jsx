export default function Timetable({shows}) {
    return (
        <div className="timetable">
            {shows.map(s => (
                <div className="timetable-row" key={s._id}>
                    <div>
                        <strong>{s.cinema.name}</strong>
                        <br />
                        {s.cinema.city} - {s.cinema.address}
                        <br />
                        Starts: {new Date(s.startTime).toLocaleDateString()};
                    </div>
                    <a href={`/buy/${s._id}`} className="btn">Buy Tickets</a>
                </div>
            ))}
        </div>
    );
}