import React, { useEffect, useState } from 'react'
import { Box, Button, Typography, Grid } from "@mui/material";
import Card from "./Card";
const carImages = [
  "https://i.pinimg.com/736x/f1/e8/e5/f1e8e522c517bc37caccd97236665cef.jpg",
  "https://i.pinimg.com/736x/fc/c0/06/fcc006a696a81ea7fe0d72adc80ab19b.jpg",
  "https://i.pinimg.com/736x/5a/a0/98/5aa09852d81a45911ff56e2fb720a53e.jpg",
  "https://i.pinimg.com/736x/cc/53/91/cc5391f34aa7e2cbc298f901de27a828.jpg",
  "https://i.pinimg.com/1200x/db/19/e0/db19e02d1a747953fcf3a6d4d96a2339.jpg",
  "https://i.pinimg.com/736x/3f/5b/40/3f5b40933ba1f982da45798849108594.jpg",
];

function GameBoard() {
  const [cards, setCards] = useState([]);
  const [firstCard, setFirstCard] = useState(null);
  const [secondCard, setSecondCard] = useState(null);
  const [lockBoard, setLockBoard] = useState(false);
  const [moves, setMoves] = useState(0);
  const [matched, setMatched] = useState(0);

  // initialize cards
  useEffect(() => {
    const shuffled = [...carImages, ...carImages]
      .sort(() => Math.random() - 0.5)
      .map((img, index) => ({
        id: index,
        img,
        flipped: false,
        matched: false,
      }));
    setCards(shuffled);
  }, []);

  // handle card click
  const handleFlip = (id) => {
    if (lockBoard) return;

    const updated = cards.map((card) =>
      card.id === id ? { ...card, flipped: !card.flipped } : card
    );
    setCards(updated);

    const flippedCard = updated.find((card) => card.id === id);
    if (!firstCard) {
      setFirstCard(flippedCard);
    } else if (!secondCard && flippedCard.id !== firstCard.id) {
      setSecondCard(flippedCard);
      setMoves((m) => m + 1);
      setLockBoard(true);
    }
  };

  // check for match
  useEffect(() => {
    if (firstCard && secondCard) {
      if (firstCard.img === secondCard.img) {
        setCards((prev) =>
          prev.map((card) =>
            card.img === firstCard.img
              ? { ...card, matched: true }
              : card
          )
        );
        setMatched((m) => m + 1);
        reset();
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              card.id === firstCard.id || card.id === secondCard.id
                ? { ...card, flipped: false }
                : card
            )
          );
          reset();
        }, 1000);
      }
    }
  }, [secondCard]);

  const reset = () => {
    setFirstCard(null);
    setSecondCard(null);
    setLockBoard(false);
  };

  const restartGame = () => {
    window.location.reload();
  };








  return (
    <div>
       <Box
      sx={{
        backgroundImage:
          "url('https://wallpaperswide.com/download/blue_sports_car-wallpaper-1920x1080.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        py: 6,
        position: "relative",
        textAlign: "center",
      }}
    >
      <Box
        sx={{
          backgroundColor: "rgba(255,255,255,0.1)",
          borderRadius: 3,
          backdropFilter: "blur(8px)",
          display: "inline-block",
          px: 4,
          py: 3,
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: "bold", fontSize: { xs: "1.2rem", sm: "1.5rem", md: "2rem" } }} gutterBottom>
          Car Memory Game
        </Typography>
        <Typography  variant="h6">Flip the cards and match all car pairs!</Typography>

        <Grid
          container
          
          justifyContent="center"
           spacing={{ xs: 1, sm: 2, md: 3 }}  
        sx={{ mt: 4, maxWidth: { xs: 300, sm: 500, md: 600 }, mx: "auto" }}
        >
          {cards.map((card) => (
            <Grid item xs={3} sm={3} md={3} key={card.id}>
              <Card
                imgSrc={card.img}
                flipped={card.flipped || card.matched}
                onClick={() => handleFlip(card.id)}
              />
            </Grid>
          ))}
        </Grid>

        <Button
          variant="contained"
          color="primary"
          onClick={restartGame}
          sx={{ mt: 4, borderRadius: 2 }}
        >
          Restart Game
        </Button>

        <Typography variant="h6" sx={{ mt: 2 ,color:'white'}}>
          Moves: {moves}
        </Typography>

        {matched === carImages.length && (
          <Typography variant="h5" sx={{ mt: 2, color: "#e3eae3ff" }}>
            🎉 You Won! 🎉
          </Typography>
        )}
      </Box>
    </Box>
    </div>
  )
}

export default GameBoard
