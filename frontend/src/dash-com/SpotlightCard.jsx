import React from "react";
import "./SpotlightCard.css";
import { Link } from "react-router-dom";

const SpotlightCard = () => {
  return (
    <section className="spotlight">
      <div className="spotlight-image">
        <img src="cart.png" alt="Skill Spotlight" />

        <div className="image-text">
          <h2>Skill Spotlight</h2>
          <p>Cloud Architecture</p>
        </div>
      </div>

      <div className="spotlight-content">
        <div className="spotlight-tags">
          <span>High Demand</span>
          <span>New Matches</span>
        </div>

        <h1>Expand your expertise.</h1>

        <p>
          We've identified 14 experts who want to learn Python and can teach you
          the intricacies of AWS Cloud Architecture in exchange.
        </p>

        <div className="spotlight-buttons">
          <Link to="/browser">
            <button className="explore-btn">Explore Experts</button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SpotlightCard;
