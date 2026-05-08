const express = require('express');
const app = express();
const port = 4000;
const moviesApi = [
    {
        id: 1,
        Movie_Title: "Deadpool & Wolverine",
        Year_Of_Release: 2024,
        Director: "Shawn Levy",
        Link: "https://www.youtube.com/watch?v=563VkYS7ckc",
    },

    {
        id: 2,
        Movie_Title: "Vanguard",
        Year_Of_Release: 2020,
        Director: "Stanley Tong",
        Link: "https://www.youtube.com/watch?v=8-aXHUa7m-U",
    },

    {
        id: 3,
        Movie_Title: "Dune: Part One",
        Year_Of_Release: 2024,
        Director: "Denis Villeneuve",
        Link: "https://www.youtube.com/watch?v=pTKDKxwQt_E",
    },

    {
        id: 4,
        Movie_Title: "Gladiator II",
        Year_Of_Release: 2024,
        Director: "Ridley Scott",
        Link: "https://www.imdb.com/title/tt9218128/",
    },

    {
        id: 5,
        Movie_Title: "Captain America: Brave New World",
        Year_Of_Release: 2025,
        Director: "Julius Onah",
        Link: "https://www.imdb.com/title/tt14513804/",
    },

    {
        id: 6,
        Movie_Title: "House of Ga'a",
        Year_Of_Release: 2024,
        Director: "Bolanle Austen-Peters",
        Link: "https://www.netflix.com/title/81681233",
    },

    {
        id: 7,
        Movie_Title: "Water and Garri",
        Year_Of_Release: 2024,
        Director: "Meji Alabi",
        Link: "https://www.imdb.com/title/tt32641935/",
    },

    {
        id: 8,
        Movie_Title: "Aníkúlápó: Rise of the Spectre",
        Year_Of_Release: 2024,
        Director: "Kunle Afolayan",
        Link: "https://www.netflix.com/ng/title/81681791",
    },

    {
        id: 9,
        Movie_Title: "Muri & Ko",
        Year_Of_Release: 2024,
        Director: "Biodun Stephen",
        Link: "https://www.imdb.com/title/tt32628697/",
    },

    {
        id: 10,
        Movie_Title: "A Tribe Called Judah",
        Year_Of_Release: 2023,
        Director: "Funke Akindele, Adeoluwa Owu",
        Link: "https://www.youtube.com/watch?v=NWaE800qwOE&pp=ygUfYSB0cmliZSBjYWxsZWQganVkYWggZnVsbCBtb3ZpZQ%3D%3D",
    },

    {
        id: 11,
        Movie_Title: "The Black Book",
        Year_Of_Release: 2023,
        Director: "Editi Effiong",
        Link: "https://www.netflix.com/ng/title/81698992",
    },

    {
        id: 12,
        Movie_Title: "Afamefuna: An Nwa Boi Story",
        Year_Of_Release: 2023,
        Director: "Kayode Kasum",
        Link: "https://www.netflix.com/ng/title/81730157",
    },

    {
        id: 13,
        Movie_Title: "Breath of Life",
        Year_Of_Release: 2023,
        Director: "BB Sasore",
        Link: "https://www.imdb.com/title/tt21094306/",
    },

    {
        id: 14,
        Movie_Title: "Blood Vessel",
        Year_Of_Release: 2023,
        Director: "Moses Inwang",
        Link: "https://www.netflix.com/ng/title/81676887",
    },

    {
        id: 15,
        Movie_Title: "Jagun Jagun (The Warrior)",
        Year_Of_Release: 2023,
        Director: "Adebayo Tijani, Tope Adebayo",
        Link: "https://www.netflix.com/ng/title/81681240",
    },

]

app.get("/movies", (req, res) => {
    res.json(moviesApi)
})

app.listen(port, () => {
    console.log(`This port is running on port ${port}`);
})