import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        error: "Invalid input: 'data' must be an array.",
      });
    }

    const odd_numbers = [];
    const even_numbers = [];
    const alphabets = [];
    const special_characters = [];

    let concatenatedAlphabets = "";
    let sum = 0;

    const alphaRegex = /^[a-zA-Z]$/; 
    const numRegex = /^-?\d+$/; 

    data.forEach((item) => {
      const strItem = String(item).trim();

      if (numRegex.test(strItem)) {
        const num = parseInt(strItem, 10);
        sum += num;
        if (num % 2 === 0) {
          even_numbers.push(strItem);
        } else {
          odd_numbers.push(strItem);
        }
      } else if (alphaRegex.test(strItem)) {
        alphabets.push(strItem.toUpperCase());
        concatenatedAlphabets += strItem;
      } else {

        special_characters.push(strItem);
      }
    });

    let concat_string = "";
    const reversedAlphabets = concatenatedAlphabets.split("").reverse().join("");
    for (let i = 0; i < reversedAlphabets.length; i++) {
      concat_string += i % 2 === 0
        ? reversedAlphabets[i].toUpperCase()
        : reversedAlphabets[i].toLowerCase();
    }

    const response = {
      is_success: true,
      user_id: "bhavya_shah_20102004",
      email: "bhavya.shah2022@vitstudent.ac.in",
      roll_number: "22BCE3289",
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum, 
      concat_string,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Error processing request:", error);
    res.status(500).json({
      is_success: false,
      error: "An internal server error occurred.",
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});
