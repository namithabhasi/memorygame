import React from 'react'
import { Box } from "@mui/material";
function Card({ imgSrc, flipped, onClick }) {
  return (
    <div>
     <Box
      onClick={onClick}
      sx={{
        width: 100,
        height: 80,
        borderRadius: 2,
        backgroundColor: "#0d6efd",
        boxShadow: "0 4px 8px rgba(0,0,0,0.5)",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        transition: "transform 0.3s",
        "&:hover": { transform: "scale(1.05)" },
          width: { xs: 80, sm: 100, md: 130 },   // width changes by screen size
    height: { xs: 70, sm: 80, md: 120 },  // height changes by screen size
      }}
    >
      {flipped ? (
        <img
          src={imgSrc}
          alt="car"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "2rem",
            color: "white",
          }}
        >
        <img src="https://cdn-icons-gif.flaticon.com/11200/11200242.gif" style={{width:'100%'}} alt="" />
        </Box>
      )}
    </Box>
    </div>
  )
}

export default Card
