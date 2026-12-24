import "../styles/testimonials.css";

const REVIEWS = [
  {
    name: "Aarav Mehta",
    role: "Engineering Student",
    image: "/avatars/aarav-mehta.png",
    comment:
      "ScripVector makes learning the stock market so simple. The dashboard is clean and super intuitive!"
  },
  {
    name: "Ananya Sharma",
    role: "Beginner Trader",
    image: "/avatars/ananya-sharma.png",
    comment:
      "I love the stock comparison feature. It helps me understand market trends easily."
  },
  {
    name: "Rohan Kapoor",
    role: "Software Developer",
    image: "/avatars/rohan-kapoor.png",
    comment:
      "The virtual wallet and order history make practice so simple. Great platform!"
  },
  {
    name: "Priya Desai",
    role: "Technology Enthusiast",
    image: "/avatars/priya-desai.png",
    comment:
      "A perfect platform for understanding the NSE market without any risk."
  },
  {
    name: "Arjun Malhotra",
    role: "Market Learner",
    image: "/avatars/arjun-malhotra.png",
    comment:
      "The interface is beautiful and the features are really useful for beginners like me."
  }
];

function ReviewCard({ review }) {
  return (
    <article className="feedback-card">
      <div className="feedback-user">

        <div className="feedback-avatar">
          <img
            src={review.image}
            alt={`${review.name} profile`}
            loading="lazy"
          />
        </div>

        <div className="feedback-user-info">
          <h3>{review.name}</h3>
          <span>{review.role}</span>
        </div>
      </div>

      <div className="feedback-stars" aria-label="5 out of 5 stars">
        ★★★★★
      </div>

      <p className="feedback-comment">
        "{review.comment}"
      </p>

      <span className="feedback-quote" aria-hidden="true">
        ”
      </span>
    </article>
  );
}

export default function Testimonials() {
  return (
    <section className="feedback-section" id="testimonials">

      <div className="feedback-heading">
        <span>TESTIMONIALS</span>

        <h2>
          Feedback that <strong>matters.</strong>
        </h2>

        <p>
          Discover what learners appreciate about the
          ScripVector virtual trading experience.
        </p>

        <small>Illustrative sample feedback</small>
      </div>

      <div className="feedback-marquee">
        <div className="feedback-track">

          <div className="feedback-group">
            {REVIEWS.map((review) => (
              <ReviewCard
                key={review.name}
                review={review}
              />
            ))}
          </div>

          <div className="feedback-group" aria-hidden="true">
            {REVIEWS.map((review) => (
              <ReviewCard
                key={`duplicate-${review.name}`}
                review={review}
              />
            ))}
          </div>

        </div>
      </div>

    </section>
  );
}
