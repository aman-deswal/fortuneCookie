import React, { useState } from "react";
import "./PromoBanner.css";

function PromoBanner() {
    const [visible, setVisible] = useState(true);

    if (!visible) return null;

    return (
        <div className="promo-banner">
            <span className="promo-banner-text">
                ✨ <strong>Upgrade to Fortune Cookie Pro</strong> — Unlock daily personalized readings, compatibility charts, and ad-free experience!
            </span>
            <button className="promo-banner-btn">Get Pro</button>
            <button className="promo-banner-close" onClick={() => setVisible(false)} aria-label="Dismiss banner">✕</button>
        </div>
    );
}

export default PromoBanner;
