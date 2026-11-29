import { Link } from "react-router-dom";
import "./HowItWorksPage.css";

interface Step {
  title: string;
  description: string;
}

const STEPS: readonly Step[] = [
  {
    title: "Choose location and dates",
    description:
      "Pick the branch where you want to collect the car and select your pick-up and drop-off dates. We only show cars that are free for your dates.",
  },
  {
    title: "Compare and pick your car",
    description:
      "Filter by type, then compare transmission, seats and price per day. Before you book, you see the total price for your exact dates.",
  },
  {
    title: "Book and pick up",
    description:
      "Confirm your booking with your account, then collect the car at your chosen branch. Opening hours and phone numbers are listed on each location.",
  },
];

export function HowItWorksPage() {
  return (
    <>
      <title>How it works - Kerbside</title>

      <section className="how" aria-labelledby="how-title">
        <div className="container">
          <h1 id="how-title" className="how__title">
            How it works
          </h1>
          <p className="how__lead">
            Renting a car with Kerbside takes three simple steps.
          </p>

          <ol className="how__steps">
            {STEPS.map((step, index) => (
              <li key={step.title} className="how-step">
                <span className="how-step__number" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h2 className="how-step__title">{step.title}</h2>
                  <p className="how-step__text">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="how__actions">
            <Link className="how__cta" to="/cars">
              Browse cars
            </Link>
            <Link className="how__link" to="/locations">
              See our locations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
