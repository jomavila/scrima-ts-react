import React from "react";
import Confetti from "react-confetti";

interface ConfettiContainerProps {
  isGameWon: boolean;
}

export default function ConfettiContainer({ isGameWon }: ConfettiContainerProps): React.JSX.Element | null {
  if (!isGameWon) {
    return null;
  } else {
    return <Confetti recycle={false} numberOfPieces={1000} />;
  }
}
