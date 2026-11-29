import { Link } from "react-router-dom";
import { useLocations } from "@/hooks/useLocations";
import "./HelpPage.css";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ: readonly FaqItem[] = [
  {
    question: "How do I find a car for my dates?",
    answer:
      "Choose a pick-up location and your pick-up and drop-off dates, then press search. The results only include cars that are free for those dates. You can narrow them down by car type.",
  },
  {
    question: "How is the total price calculated?",
    answer:
      "The total is the daily rate multiplied by the number of rental days. You can see it on the car page for your exact dates, before you book.",
  },
  {
    question: "Why does a car say it isn't available?",
    answer:
      "The car is already booked for part of the dates you selected. Try shifting your dates, or choose a similar car or another location.",
  },
  {
    question: "Where do I collect the car?",
    answer:
      "At the branch you selected when searching. Every branch's address, phone number and opening hours are listed on the Locations page.",
  },
  {
    question: "Can I drop the car off at a different time than I picked it up?",
    answer:
      "Yes, you choose both the pick-up and drop-off date and time. The drop-off must be after the pick-up.",
  },
];

export function HelpPage() {
  const { data: locations = [], isLoading, error } = useLocations();
  const activeLocations = locations.filter((location) => location.active);

  return (
    <>
      <title>Help - Kerbside</title>

      <section className="help" aria-labelledby="help-title">
        <div className="container">
          <h1 id="help-title" className="help__title">
            Help
          </h1>
          <p className="help__lead">
            Quick answers to common questions. New here? See{" "}
            <Link to="/how-it-works">how it works</Link>.
          </p>

          <h2 className="help__subtitle">Frequently asked questions</h2>

          <div className="help__faq">
            {FAQ.map((item) => (
              <details key={item.question} className="faq">
                <summary className="faq__question">{item.question}</summary>
                <p className="faq__answer">{item.answer}</p>
              </details>
            ))}
          </div>

          <h2 className="help__subtitle">Contact a branch</h2>
          <p className="help__text">
            Can't find what you need? Call the branch where you're collecting
            your car.
          </p>

          {isLoading && <p role="status">Loading branches...</p>}

          {error && (
            <p role="alert">
              Couldn't load branch contacts. See the{" "}
              <Link to="/locations">Locations page</Link> instead.
            </p>
          )}

          {!isLoading && !error && activeLocations.length > 0 && (
            <ul className="help__contacts">
              {activeLocations.map((location) => (
                <li key={location.id} className="contact">
                  <h3 className="contact__name">
                    {location.name}, {location.city}
                  </h3>
                  <p className="contact__line">
                    <a href={`tel:${location.phone.replace(/\s+/g, "")}`}>
                      {location.phone}
                    </a>
                  </p>
                  <p className="contact__line">{location.openingHours}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
