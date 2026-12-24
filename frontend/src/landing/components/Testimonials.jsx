import { useEffect, useRef, useState } from "react";
import "../styles/testimonials.css";

const REVIEWS = [
  {
    name: "Aarav Sharma",
    role: "Engineering Student",
    image: "https://i.pravatar.cc/120?img=12",
    rating: 5,
    comment:
      "ScripVector is a great way to understand stock market trading without risking real money. The dashboard is clean and easy to use."
  },
  {
    name: "Priya Patel",
    role: "Beginner Trader",
    image: "https://i.pravatar.cc/120?img=47",
    rating: 5,
    comment:
      "I really like the stock comparison feature. It helps me understand how different NSE stocks perform over time."
  },
  {
    name: "Rohan Deshmukh",
    role: "Computer Science Student",
    image: "https://i.pravatar.cc/120?img=13",
    rating: 5,
    comment:
      "The virtual wallet and order history make practicing trading simple. A useful platform for learning the basics."
  },
  {
    name: "Sneha Kulkarni",
    role: "Technology Enthusiast",
    image: "https://i.pravatar.cc/120?img=44",
    rating: 5,
    comment:
      "The interface looks professional, and I love having holdings, portfolio charts and market prices in one place."
  },
  {
    name: "Aditya Verma",
    role: "Market Learner",
    image: "https://i.pravatar.cc/120?img=14",
    rating: 5,
    comment:
      "A nice platform for exploring the Indian stock market. The buy and sell simulation makes learning more interactive."
  }
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const next = () => {
    setActive((prev) => (prev + 1) % REVIEWS.length);
  };

  const previous = () => {
    setActive((prev) =>
      (prev - 1 + REVIEWS.length) % REVIEWS.length
    );
  };

  useEffect(() => {
    if (paused) return;

    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % REVIEWS.length);
    }, 4500);

    return () => clearInterval(timerRef.current);
  }, [paused]);

  return (
    <section
      id="testimonials"
      className="ts"
      aria-label="Sample user feedback"
    >
      <div className="ts-container">

        <div className="ts-heading">
          <span className="ts-eyebrow">TESTIMONIALS</span>

          <h2>
            Feedback that <span>matters.</span>
          </h2>

          <p>
            Discover what learners appreciate about the
            ScripVector virtual trading experience.
          </p>

          <span className="ts-demo-label">
            Illustrative sample feedback
          </span>
        </div>

        <div
          className="ts-slider"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setPaused(false);
            }
          }}
        >
          <div className="ts-window">
            <div
              className="ts-track"
              style={{
                transform: `translateX(-${active * 100}%)`
              }}
            >
              {REVIEWS.map((review) => (
                <article className="ts-card" key={review.name}>
                  <div className="ts-stars" aria-label="5 out of 5 stars">
                    {"★".repeat(review.rating)}
                  </div>

                  <div className="ts-quote">“</div>

                  <p className="ts-comment">
                    {review.comment}
                  </p>

                  <div className="ts-user">
                    <img
                      src={review.image}
                      alt={`${review.name} sample profile`}
                      loading="lazy"
                    />

                    <div>
                      <h3>{review.name}</h3>
                      <span>{review.role}</span>
                    </div>

                    <span className="ts-check" title="Sample profile">
                      ★
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="ts-controls">
            <button
              type="button"
              className="ts-arrow"
              onClick={previous}
              aria-label="Previous feedback"
            >
              &#8592;
            </button>

            <div className="ts-dots">
              {REVIEWS.map((review, index) => (
                <button
                  key={review.name}
                  type="button"
                  className={`ts-dot ${active === index ? "active" : ""}`}
                  onClick={() => setActive(index)}
                  aria-label={`Show feedback ${index + 1}`}
                  aria-current={active === index ? "true" : undefined}
                />
              ))}
            </div>

            <button
              type="button"
              className="ts-arrow"
              onClick={next}
              aria-label="Next feedback"
            >
              &#8594;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
