import React, { useState } from "react";
import { FAQS } from "../../data/content";
import "./FAQ.css";

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <div className="faq">
      <div className="faq__intro">
        <h2 className="faq__heading">FAQ</h2>
        <p className="faq__text">
          Have a question? Reach out via any of the social platforms in the
          footer and expect a reply within a day.
        </p>
      </div>
      <div>
        {FAQS.map((f, i) => (
          <div key={f.q} className="faq__item">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="faq__question"
            >
              <span>{f.q}</span>
              <span className="faq__toggle">{open === i ? "–" : "+"}</span>
            </button>
            {open === i && <p className="faq__answer">{f.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
