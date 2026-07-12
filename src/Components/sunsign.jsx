import React from "react";
import './sunsign.css';
import aries from './aries_logo.png';
import taurus from './Taurus_logo.png';
import gemini from './gemini_logo.png';
import cancer from './cancer_logo.png';
import leo from './leo_logo.png';
import virgo from './virgo_logo.png';
import libra from './libra_logo.png';
import scorpio from './scorpio_logo.png';
import sagittarius from './sagittarius_logo.png';
import capricorn from './capricorn_logo.png';
import aquarius from './aquarius_logo.png';
    import pisces from './pisces_logo.png';
import logo from './fortune_logo.png';

    const horoscopeBaseUrl = "https://www.astrology.com/horoscope/daily/";

    const signs = [
        { name: "Aries", date: "Mar 21 - Apr 19", element: "Fire", img: aries, link: `${horoscopeBaseUrl}aries.html` },
        { name: "Taurus", date: "Apr 20 - May 20", element: "Earth", img: taurus, link: `${horoscopeBaseUrl}taurus.html` },
        { name: "Gemini", date: "May 21 - Jun 20", element: "Air", img: gemini, link: `${horoscopeBaseUrl}gemini.html` },
        { name: "Cancer", date: "Jun 21 - Jul 22", element: "Water", img: cancer, link: `${horoscopeBaseUrl}cancer.html` },
        { name: "Leo", date: "Jul 23 - Aug 22", element: "Fire", img: leo, link: `${horoscopeBaseUrl}leo.html` },
        { name: "Virgo", date: "Aug 23 - Sep 22", element: "Earth", img: virgo, link: `${horoscopeBaseUrl}virgo.html` },
        { name: "Libra", date: "Sep 23 - Oct 22", element: "Air", img: libra, link: `${horoscopeBaseUrl}libra.html` },
        { name: "Scorpio", date: "Oct 23 - Nov 21", element: "Water", img: scorpio, link: `${horoscopeBaseUrl}scorpio.html` },
        { name: "Sagittarius", date: "Nov 22 - Dec 21", element: "Fire", img: sagittarius, link: `${horoscopeBaseUrl}sagittarius.html` },
        { name: "Capricorn", date: "Dec 22 - Jan 19", element: "Earth", img: capricorn, link: `${horoscopeBaseUrl}capricorn.html` },
        { name: "Aquarius", date: "Jan 20 - Feb 18", element: "Air", img: aquarius, link: `${horoscopeBaseUrl}aquarius.html` },
        { name: "Pisces", date: "Feb 19 - Mar 20", element: "Water", img: pisces, link: `${horoscopeBaseUrl}pisces.html` },
    ];

    function Sunsign() {
        return (
            <main className="fortuneApp">
                <section className="hero" aria-labelledby="page-title">
                    <nav className="topBar" aria-label="Fortune Cookie">
                        <a className="brand" href="/" aria-label="Fortune Cookie home">
                            <img src={logo} width={72} height={72} alt="" />
                            <span>Fortune Cookie</span>
                        </a>
                        <a className="navLink" href="#signs">Explore signs</a>
                    </nav>

                    <div className="heroGrid">
                        <div className="heroCopy">
                            <p className="eyebrow">Daily astrology, refreshed</p>
                            <h1 id="page-title">Open a brighter read on your day.</h1>
                            <p className="heroText">
                                Choose your sun sign for a fast path to today's horoscope, wrapped in a calmer,
                                responsive, modern Fortune Cookie experience.
                            </p>
                            <div className="heroActions">
                                <a className="primaryAction" href="#signs">Pick your sign</a>
                                <a
                                    className="secondaryAction"
                                    href="https://en.wikipedia.org/wiki/Fortune_cookie"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    What is a fortune cookie?
                                </a>
                            </div>
                        </div>

                        <aside className="oracleCard" aria-label="Today's fortune">
                            <span className="cardLabel">Today</span>
                            <p>"Trust the nudge. Small rituals can still point toward big momentum."</p>
                        </aside>
                    </div>
                </section>

                <section id="signs" className="signSection" aria-labelledby="signs-title">
                    <div className="sectionHeader">
                        <p className="eyebrow">Zodiac shortcuts</p>
                        <h2 id="signs-title">Choose your sign</h2>
                        <p>Each card opens the current daily horoscope in a new tab.</p>
                    </div>

                    <ul className="signGrid">
                        {signs.map((sign) => (
                            <li key={sign.name}>
                                <a className="signCard" href={sign.link} rel="noreferrer" target="_blank">
                                    <span className="elementPill">{sign.element}</span>
                                    <img src={sign.img} width={160} height={160} alt={`${sign.name} zodiac symbol`} />
                                    <span className="signName">{sign.name}</span>
                                    <span className="signDate">{sign.date}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>

                <footer className="appFooter">
                    <span>Made for curious mornings.</span>
                    <a href="https://github.com/amandeswal10" rel="noreferrer" target="_blank">github.com/amandeswal10</a>
                </footer>
            </main>
        );
    }

    export default Sunsign;