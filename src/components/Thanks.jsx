// import CSS
import "./css/Thanks.css"

// import React Icons

import {
  BsFillEmojiHeartEyesFill,
  BsFillEmojiSmileFill,
  BsFillEmojiNeutralFill,
  BsFillEmojiFrownFill,
} from "react-icons/bs";

const emojis = {
  unsatisfied: <BsFillEmojiFrownFill size={30} color="#ff0000" />,
  neutral: <BsFillEmojiNeutralFill size={30} color="#ffcc00" />,
  satisfied: <BsFillEmojiSmileFill size={30} color="#00cc00" />,
  verySatisfied: <BsFillEmojiHeartEyesFill size={30} color="#ff69b4" />,
};

const Thanks = ( {data } ) => {
  return (
    <div className="thanks-container">
      <h2>Falta pouco...</h2>
      <p>A sua opinião é muito importante, em breve você receberá um cumpo de 30% de desconto para a próximo compra. </p>
      <p>Para concluir sua avaliação clique no botão de Enviar abaixo.</p>
      <h3>Aqui está o resumo da sua avaliação:</h3>
      <p className="review-data">
        <span>Satisfação com o produto: </span>
        {emojis[data.review]}
      </p>
      <p className="review-data">
        <span>Comentário: </span>
        {data.comment}
      </p>
    </div>
  )
}

export default Thanks;
