// import React Icons

import {
  BsFillEmojiHeartEyesFill,
  BsFillEmojiSmileFill,
  BsFillEmojiNeutralFill,
  BsFillEmojiFrownFill,
} from "react-icons/bs";

// import CSS
import "./css/Review.css";

const ReviewForm = ({ data, updateFieldHandler }) => {
  return (
    <div className="review-form">
      <div className="form-control score-container">
        <label htmlFor="unsatisfied" className="radio-container">
          <input
            type="radio"
            name="review"
            value="unsatisfied"
            required
            checked={data.review === "unsatisfied"}
            onChange={(e) => updateFieldHandler("review", e.target.value)}
          />
          <BsFillEmojiFrownFill className="icon unhappy" />
          <p>Insatisfeito</p>
        </label>

        <label htmlFor="neutral" className="radio-container">
          <input
            type="radio"
            name="review"
            value="neutral"
            required
            checked={data.review === "neutral"}
            onChange={(e) => updateFieldHandler("review", e.target.value)}
          />
          <BsFillEmojiNeutralFill className="icon neutral" />
          <p>Poderia ser melhor</p>
        </label>

        <label htmlFor="satisfied" className="radio-container">
          <input
            type="radio"
            name="review"
            value="satisfied"
            required
            checked={data.review === "satisfied"}
            onChange={(e) => updateFieldHandler("review", e.target.value)}
          />
          <BsFillEmojiSmileFill className="icon happy" />
          <p>Satisfeito</p>
        </label>

        <label htmlFor="verySatisfied" className="radio-container">
          <input
            type="radio"
            name="review"
            value="verySatisfied"
            required
            checked={data.review === "verySatisfied"}
            onChange={(e) => updateFieldHandler("review", e.target.value)}
          />
          <BsFillEmojiHeartEyesFill className="icon very-happy" />
          <p>Muito satisfeito</p>
        </label>
      </div>

      <div className="form-control">
        <label htmlFor="comment">Comentários</label>
        <textarea
          name="comments"
          id="comments"
          placeholder="Deixe seu comentário aqui..."
          value={data.comment || ""}
          onChange={(e) => updateFieldHandler("comment", e.target.value)}
        ></textarea>
      </div>
    </div>
  );
};

export default ReviewForm;
