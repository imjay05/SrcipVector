import "../styles/testimonials.css";

const REVIEWS = [
  {
    name: "Daniel Carter",
    role: "Engineering Student",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    comment: "ScripVector is an amazing platform to learn trading. The dashboard is super clean and easy to use!"
  },
  {
    name: "Emily Roberts",
    role: "Beginner Trader",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    comment: "I love the stock comparison feature. It helps me understand market trends effortlessly."
  },
  {
    name: "Michael Anderson",
    role: "Software Developer",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    comment: "The virtual wallet and order history make practice so simple. Great experience!"
  },
  {
    name: "Sophia Martinez",
    role: "Technology Enthusiast",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    comment: "A perfect platform for understanding the stock market without risking real money."
  },
  {
    name: "James Wilson",
    role: "Market Learner",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    comment: "The interface is beautiful and the features are really useful for beginners like me."
  }
];

function ReviewCard({ review }) {
  return (
    <article className="feedback-card">
      <div className="feedback-user">
        <img src={review.image} alt={review.name} loading="lazy" />

        <div className="feedback-user-info">
          <h3>{review.name}</h3>
          <span>{review.role}</span>
        </div>
      </div>

      <div className="feedback-stars">★★★★★</div>

      <p className="feedback-comment">
        "{review.comment}"
      </p>

      <span className="feedback-quote">”</span>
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
        <small>Illustrative feedback</small>
      </div>

      <div className="feedback-marquee">
        <div className="feedback-track">

          {/* First set */}
          <div className="feedback-group">
            {REVIEWS.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </div>

          <div className="feedback-group" aria-hidden="true">
            {REVIEWS.map((review) => (
              <ReviewCard key={`duplicate-${review.name}`} review={review} />
            ))}
          </div>

        </div>
      </div>

    </section>
  );
}
