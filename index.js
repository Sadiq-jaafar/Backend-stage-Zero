// index.js
import express from "express";
import axios from "axios";

const app = express();
const PORT = process.env.PORT || 3000;


import cors from "cors";
app.use(cors());


app.get("/", (req, res) => {
  res.send("Backend  Stage 0 API is running ");
});


app.get("/me", async (req, res) => {
  try {
    const catResponse = await axios.get("https://catfact.ninja/fact", {
      timeout: 5000, 
    });

    const catFact = catResponse.data?.fact || "Cats are mysterious creatures! ";

    
    const profileResponse = {
      status: "success",
      user: {
        email: "jaafarsadiqyusuf@gmail.com",
        name: "Jaafar Sadiq",
        stack: "Node.js/Express",
      },
      timestamp: new Date().toISOString(), 
      fact: catFact,
    };

    
    res.status(200).json(profileResponse);
  } catch (error) {
    console.error("Error fetching cat fact:", error.message);

    
    res.status(200).json({
      status: "success",
      user: {
        email: "youremail@example.com",
        name: "Your Full Name",
        stack: "Node.js/Express",
      },
      timestamp: new Date().toISOString(),
      fact: "Could not fetch a cat fact right now . Please try again later.",
    });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
