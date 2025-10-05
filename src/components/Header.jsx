import React from "react";

function Header() {
    return (
        <header>
            <h1>My Full-Event App</h1>
            <nav>
                <ul>
                    <li><a href="#details">Event Details</a></li>
                    <li><a href="#cta">Call to Action</a></li>
                    <li><a href="#schedule">Schedule</a></li>
                    <li><a href="#speakers">Speakers</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;