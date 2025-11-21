import {Link} from "react-router-dom";

export default function Header() {
    return (
        <header className="header">
            <div className="conatiner">
                <h1><Link to="/" />Cinema App</h1>
            </div>
        </header>
    );
}