import {Link} from "react-router-dom";

export default function Header() {
    return (
        <header className="header">
            <div className="container">
                <h1>
                    <Link to="/">Cinema app</Link>
                </h1>
                <p>
                    <Link to={"/tickets"}>Find my tickets</Link>
                </p>
            </div>
        </header>
    );
}