function Card({ symbol, isFlipped, handleClick, disabled }) {
  return (
    <div
      className={`card ${isFlipped ? "flipped" : ""}`}
      onClick={() => {
        if (!disabled && !isFlipped) handleClick();
      }}
    >
      <div className="card-inner">
        
        {/* Front Side */}
        <div className="card-front">
          ?
        </div>

        {/* Back Side */}
        <div className="card-back">
          {symbol}
        </div>

      </div>
    </div>
  );
}

export default Card;