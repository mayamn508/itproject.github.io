const moviesList = [
    {
        imdbID: "tt1375666",
        Title: "Inception",
        Year: "2010",
        Runtime: "148 min",
        Director: "Christopher Nolan",
        Actors: "Leonardo DiCaprio, Joseph Gordon-Levitt, Ellen Page",
        Genre: "Action, Adventure, Sci-Fi",
        Plot: "Dom Cobb is a skilled thief, the absolute best in the dangerous art of extraction, stealing valuable secrets from deep within the subconscious during the dream state, when the mind is at its most vulnerable. Cobb's rare ability has made him a coveted player in this treacherous new world of corporate espionage, but it has also made him an international fugitive and cost him everything he has ever loved. Now Cobb is being offered a chance at redemption. One last job could give him his life back but only if he can accomplish the impossible, inception. Instead of the perfect heist, Cobb and his team of specialists have to pull off the reverse: their task is not to steal an idea, but to plant one. If they succeed, it could be the perfect crime. But no amount of careful planning or expertise can prepare the team for the dangerous enemy that seems to predict their every move. An enemy that only Cobb could have seen coming.",
        Poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.8/10" },
            { Source: "Rotten Tomatoes", Value: "87%" },
            { Source: "Metacritic", Value: "74/100" }
        ]
    },
    {
        imdbID: "tt0816692",
        Title: "Interstellar",
        Year: "2014",
        Runtime: "169 min",
        Director: "Christopher Nolan",
        Actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
        Genre: "Adventure, Drama, Sci-Fi",
        Plot: "In the near future around the American Midwest, Cooper, an ex-science engineer and pilot, is tied to his farming land with his daughter Murph and son Tom. As devastating sandstorms ravage Earth's crops, the people of Earth realize their life here is coming to an end as food begins to run out. Eventually stumbling upon a N.A.S.A. base 6 hours from Cooper's home, he is asked to go on a daring mission with a few other scientists into a wormhole because of Cooper's scientific intellect and ability to pilot aircraft unlike the other crew members. In order to find a new home while Earth decays, Cooper must decide to either stay, or risk never seeing his children again in order to save the human race by finding another habitable planet.",
        Poster: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.6/10" },
            { Source: "Rotten Tomatoes", Value: "73%" },
            { Source: "Metacritic", Value: "74/100" }
        ]
    },
    {
        imdbID: "tt0468569",
        Title: "The Dark Knight",
        Year: "2008",
        Runtime: "152 min",
        Director: "Christopher Nolan",
        Actors: "Christian Bale, Heath Ledger, Aaron Eckhart",
        Genre: "Action, Crime, Drama",
        Plot: "Set within a year after the events of Batman Begins (2005), Batman, Lieutenant James Gordon, and new District Attorney Harvey Dent successfully begin to round up the criminals that plague Gotham City, until a mysterious and sadistic criminal mastermind known only as The Joker appears in Gotham, creating a new wave of chaos. Batman's struggle against The Joker becomes deeply personal, forcing him to confront everything he believes and improve his technology to stop him. A love triangle develops between Bruce Wayne, Dent, and Rachel Dawes.",
        Poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "9.0/10" },
            { Source: "Rotten Tomatoes", Value: "94%" },
            { Source: "Metacritic", Value: "84/100" }
        ]
    },
    {
        imdbID: "tt0110912",
        Title: "Pulp Fiction",
        Year: "1994",
        Runtime: "154 min",
        Director: "Quentin Tarantino",
        Actors: "John Travolta, Uma Thurman, Samuel L. Jackson",
        Genre: "Crime, Drama",
        Plot: "Jules Winnfield (Samuel L. Jackson) and Vincent Vega (John Travolta) are two hitmen who are out to retrieve a suitcase stolen from their employer, mob boss Marsellus Wallace (Ving Rhames). Wallace has also asked Vincent to take his wife Mia (Uma Thurman) out a few days later when Wallace himself will be out of town. Butch Coolidge (Bruce Willis) is an aging boxer who is paid by Wallace to lose his fight. The lives of these seemingly unrelated people are woven together comprising of a series of funny, bizarre and uncalled-for incidents.",
        Poster: "https://m.media-amazon.com/images/M/MV5BYTViYTE3ZGQtNDBlMC00ZTAyLTkyODMtZGRiZDg0MjA2YThkXkEyXkFqcGc@._V1_QL75_UY562_CR3,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.9/10" },
            { Source: "Rotten Tomatoes", Value: "92%" },
            { Source: "Metacritic", Value: "94/100" }
        ]
    },
    {
        imdbID: "tt0133093",
        Title: "The Matrix",
        Year: "1999",
        Runtime: "136 min",
        Director: "Lana Wachowski, Lilly Wachowski",
        Actors: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
        Genre: "Action, Sci-Fi",
        Plot: "Thomas A. Anderson is a man living two lives. By day he is an average computer programmer and by night a hacker known as Neo. Neo has always questioned his reality, but the truth is far beyond his imagination. Neo finds himself targeted by the police when he is contacted by Morpheus, a legendary computer hacker branded a terrorist by the government. As a rebel against the machines, Neo must confront the agents: super-powerful computer programs devoted to stopping Neo and the entire human rebellion.",
        Poster: "https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.7/10" },
            { Source: "Rotten Tomatoes", Value: "88%" },
            { Source: "Metacritic", Value: "73/100" }
        ]
    },
    {
        imdbID: "tt0137523",
        Title: "Fight Club",
        Year: "1999",
        Runtime: "139 min",
        Director: "David Fincher",
        Actors: "Brad Pitt, Edward Norton, Meat Loaf",
        Genre: "Drama",
        Plot: "A nameless first-person narrator attends support groups in an attempt to subdue his emotional state and relieve his insomniac state. When he meets Marla, another fake attendee of support groups, his life seems to become a little more bearable. However, when he associates himself with Tyler he is dragged into an underground fight club and soap-making scheme. Together the two men spiral out of control and engage in competitive rivalry for love and power.",
        Poster: "https://m.media-amazon.com/images/M/MV5BOTgyOGQ1NDItNGU3Ny00MjU3LTg2YWEtNmEyYjBiMjI1Y2M5XkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.8/10" },
            { Source: "Rotten Tomatoes", Value: "79%" },
            { Source: "Metacritic", Value: "66/100" }
        ]
    },
    {
        imdbID: "tt0109830",
        Title: "Forrest Gump",
        Year: "1994",
        Runtime: "142 min",
        Director: "Robert Zemeckis",
        Actors: "Tom Hanks, Robin Wright, Gary Sinise",
        Genre: "Drama, Romance",
        Plot: "Forrest Gump is a simple man with a low I.Q. but good intentions. He is running through childhood with his best and only friend Jenny. His 'mama' teaches him the ways of life and leaves him to choose his destiny. Forrest joins the army for service in Vietnam, finding new friends called Dan and Bubba, he wins medals, creates a famous shrimp fishing fleet, inspires people to jog, starts a ping-pong craze, creates the smiley, writes bumper stickers and songs, donates to people and meets the president several times. However, this is all irrelevant to Forrest who can only think of his childhood sweetheart Jenny Curran, who has messed up her life. Although in the end all he wants to prove is that anyone can love anyone.",
        Poster: "https://m.media-amazon.com/images/M/MV5BNDYwNzVjMTItZmU5YS00YjQ5LTljYjgtMjY2NDVmYWMyNWFmXkEyXkFqcGc@._V1_QL75_UY562_CR4,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.8/10" },
            { Source: "Rotten Tomatoes", Value: "71%" },
            { Source: "Metacritic", Value: "82/100" }
        ]
    },
    {
        imdbID: "tt0111161",
        Title: "The Shawshank Redemption",
        Year: "1994",
        Runtime: "142 min",
        Director: "Frank Darabont",
        Actors: "Tim Robbins, Morgan Freeman, Bob Gunton",
        Genre: "Drama",
        Plot: "Chronicles the experiences of a formerly successful banker as a prisoner in the gloomy jailhouse of Shawshank after being found guilty of a crime he did not commit. The film portrays the man's unique way of dealing with his new, torturous life; along the way he befriends a number of fellow prisoners, most notably a wise long-term inmate named Red.",
        Poster: "https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "9.3/10" },
            { Source: "Rotten Tomatoes", Value: "91%" },
            { Source: "Metacritic", Value: "80/100" }
        ]
    },
    {
        imdbID: "tt0903747",
        Title: "Breaking Bad",
        Year: "2008",
        Runtime: "45 min per episode",
        Director: "Vince Gilligan",
        Actors: "Bryan Cranston, Aaron Paul, Anna Gunn",
        Genre: "Crime, Drama, Thriller",
        Plot: "Walter White is a chemistry genius but works as a chemistry teacher at a high school in Albuquerque, New Mexico. His life drastically changes when he's diagnosed with stage III terminal lung cancer and given a prognosis of two years to live. To ensure that his pregnant wife and disabled teenage son have a financial future, he uses his chemistry background to create and sell the world's finest crystal methamphetamine. To sell his signature blue meth, he teams up with Jesse Pinkman, a former student of his. The meth makes them very rich very quickly, but it attracts the attention of his DEA brother-in-law, Hank. As Walter and Jesse's status in the drug world escalates, Walter becomes a dangerous criminal, and Jesse becomes a hot-headed salesman. Hank is always hot on his tail, forcing Walter to devise new ways to cover his tracks.",
        Poster: "https://m.media-amazon.com/images/M/MV5BMzU5ZGYzNmQtMTdhYy00OGRiLTg0NmQtYjVjNzliZTg1ZGE4XkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "9.5/10" },
            { Source: "Rotten Tomatoes", Value: "96%" },
            { Source: "Metacritic", Value: "99/100" }
        ]
    },
    {
        imdbID: "tt4574334",
        Title: "Stranger Things",
        Year: "2016",
        Runtime: "51 min per episode",
        Director: "The Duffer Brothers",
        Actors: "Millie Bobby Brown, Finn Wolfhard, Winona Ryder",
        Genre: "Drama, Fantasy, Horror",
        Plot: "When Will Byers suddenly goes missing, the whole town of Hawkins, Indiana, turns upside down. Many people are on the search for Will, including his mother Joyce, his brother Jonathan, his friends Mike, Dustin, and Lucas, Police Chief Jim Hopper, and other notable people. But one thing leads to another, creating a supernatural trail. And things get even weirder when a little girl with a shaved head comes into the story.",
        Poster: "https://m.media-amazon.com/images/M/MV5BNjRiMTA4NWUtNmE0ZC00NGM0LWJhMDUtZWIzMDM5ZDIzNTg3XkEyXkFqcGc@._V1_QL75_UY562_CR35,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.7/10" },
            { Source: "Rotten Tomatoes", Value: "91%" },
            { Source: "Metacritic", Value: "72/100" }
        ]
    },
    {
        imdbID: "tt15398776",
        Title: "Oppenheimer",
        Year: "2023",
        Runtime: "180 min",
        Director: "Christopher Nolan",
        Actors: "Cillian Murphy, Emily Blunt, Matt Damon",
        Genre: "Biography, Drama, History",
        Plot: "A dramatization of the life story of J. Robert Oppenheimer, the physicist who had a large hand in the development of the atomic bomb, thus helping end World War 2. We see his life from university days all the way to post-WW2, where his fame saw him embroiled in political machinations.",
        Poster: "https://m.media-amazon.com/images/M/MV5BN2JkMDc5MGQtZjg3YS00NmFiLWIyZmQtZTJmNTM5MjVmYTQ4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.5/10" },
            { Source: "Rotten Tomatoes", Value: "93%" },
            { Source: "Metacritic", Value: "88/100" }
        ]
    },
    {
        imdbID: "tt1630029",
        Title: "Avatar: The Way of Water",
        Year: "2022",
        Runtime: "192 min",
        Director: "James Cameron",
        Actors: "Sam Worthington, Zoe Saldana, Sigourney Weaver",
        Genre: "Action, Adventure, Fantasy",
        Plot: "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Na'vi race to protect their home.",
        Poster: "https://m.media-amazon.com/images/M/MV5BNWI0Y2NkOWEtMmM2OC00MjQ3LWI1YzItZGQxYzQ3NzI4NWZmXkEyXkFqcGc@._V1_SX300.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "7.8/10" },
            { Source: "Rotten Tomatoes", Value: "76%" },
            { Source: "Metacritic", Value: "67/100" }
        ]
    },
    {
        imdbID: "tt0068646",
        Title: "The Godfather",
        Year: "1972",
        Runtime: "175 min",
        Director: "Francis Ford Coppola",
        Actors: "Marlon Brando, Al Pacino, James Caan",
        Genre: "Crime, Drama",
        Plot: "The Godfather (Don) Vito Corleone is the head of the Corleone mafia family in New York. He is at the event of his daughter's wedding. Michael, Vito's youngest son and a decorated WWII Marine is also present at the wedding. Michael seems to be uninterested in being a part of the family business. Vito is a powerful man, and is kind to all those who give him respect but is ruthless against those who do not. But when a powerful and treacherous rival wants to sell drugs and needs the Don's influence for the same, Vito refuses to do it. What follows is a clash between Vito's fading old values and the new ways which may cause Michael to do the thing he was most reluctant in doing and wage a mob war against all the other mafia families which could tear the Corleone family apart.",
        Poster: "https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_QL75_UY562_CR8,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "9.2/10" },
            { Source: "Rotten Tomatoes", Value: "97%" },
            { Source: "Metacritic", Value: "100/100" }
        ]
    },
    {
        imdbID: "tt0076759",
        Title: "Star Wars: A New Hope",
        Year: "1977",
        Runtime: "121 min",
        Director: "George Lucas",
        Actors: "Mark Hamill, Harrison Ford, Carrie Fisher",
        Genre: "Action, Adventure, Fantasy",
        Plot: "The Imperial Forces, under orders from cruel Darth Vader, hold Princess Leia hostage in their efforts to quell the rebellion against the Galactic Empire. Luke Skywalker and Han Solo, captain of the Millennium Falcon, work together with the companionable droid duo R2-D2 and C-3PO to rescue the beautiful princess, help the Rebel Alliance and restore freedom and justice to the Galaxy. ",
        Poster: "https://m.media-amazon.com/images/M/MV5BOGUwMDk0Y2MtNjBlNi00NmRiLTk2MWYtMGMyMDlhYmI4ZDBjXkEyXkFqcGc@._V1_SX300.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.6/10" },
            { Source: "Rotten Tomatoes", Value: "93%" },
            { Source: "Metacritic", Value: "90/100" }
        ]
    },
    {
        imdbID: "tt0167260",
        Title: "The Lord of the Rings: The Return of the King",
        Year: "2003",
        Runtime: "201 min",
        Director: "Peter Jackson",
        Actors: "Elijah Wood, Viggo Mortensen, Ian McKellen",
        Genre: "Action, Adventure, Drama",
        Plot: "The final confrontation between the forces of good and evil fighting for control of the future of Middle-earth. Frodo and Sam reach Mordor in their quest to destroy the One Ring, while Aragorn leads the forces of good against Sauron's evil army at the stone city of Minas Tirith.",
        Poster: "https://m.media-amazon.com/images/M/MV5BMTZkMjBjNWMtZGI5OC00MGU0LTk4ZTItODg2NWM3NTVmNWQ4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "9.0/10" },
            { Source: "Rotten Tomatoes", Value: "95%" },
            { Source: "Metacritic", Value: "94/100" }
        ]
    },
    {
        imdbID: "tt7286456",
        Title: "Joker",
        Year: "2019",
        Runtime: "122 min",
        Director: "Todd Phillips",
        Actors: "Joaquin Phoenix, Robert De Niro, Zazie Beetz",
        Genre: "Crime, Drama, Thriller",
        Plot: "A socially inept clown for hire - Arthur Fleck aspires to be a stand up comedian among his small job working dressed as a clown holding a sign for advertising. He takes care of his mother, Penny Fleck, and as he learns more about his mental illness, he learns more about his past. Dealing with all the negativity and bullying from society, he heads downwards on a spiral, in turn showing how his alter ego, Joker, came to be.",
        Poster: "https://m.media-amazon.com/images/M/MV5BNzY3OWQ5NDktNWQ2OC00ZjdlLThkMmItMDhhNDk3NTFiZGU4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.4/10" },
            { Source: "Rotten Tomatoes", Value: "69%" },
            { Source: "Metacritic", Value: "59/100" }
        ]
    },
    {
        imdbID: "tt4154796",
        Title: "Avengers: Endgame",
        Year: "2019",
        Runtime: "181 min",
        Director: "Anthony Russo, Joe Russo",
        Actors: "Robert Downey Jr., Chris Evans, Mark Ruffalo",
        Genre: "Action, Adventure, Drama",
        Plot: "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
        Poster: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.4/10" },
            { Source: "Rotten Tomatoes", Value: "94%" },
            { Source: "Metacritic", Value: "78/100" }
        ]
    },
    {
        imdbID: "tt6751668",
        Title: "Parasite",
        Year: "2019",
        Runtime: "132 min",
        Director: "Bong Joon-ho",
        Actors: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
        Genre: "Drama, Thriller",
        Plot: "The Kims - mother and father Chung-sook and Ki-taek, and their young adult offspring, son Ki-woo and daughter Ki-jung - are a poor family living in a shabby and cramped half basement apartment in a busy lower working class commercial district of Seoul. Without even knowing it, they, especially Mr. and Mrs. Kim, literally smell of poverty. Often as a collective, they perpetrate minor scams to get by, and even when they have jobs, they do the minimum work required. Ki-woo is the one who has dreams of getting out of poverty by one day going to university. Despite not having that university education, Ki-woo is chosen by his university student friend Min, who is leaving to go to school, to take over his tutoring job to Park Da-hye, who Min plans to date once he returns to Seoul and she herself is in university. The Parks are a wealthy family who for four years have lived in their modernistic house designed by and the former residence of famed architect Namgoong. While Mr. and Mrs. Park are all about status, Mrs. Park has a flighty, simpleminded mentality and temperament, which Min tells Ki-woo to feel comfortable in lying to her about his education to get the job. In getting the job, Ki-woo further learns that Mrs. Park is looking for an art therapist for the Parks' adolescent son, Da-song, Ki-woo quickly recommending his professional art therapist friend Jessica, really Ki-jung who he knows can pull off the scam in being the easiest liar of the four Kims. In Ki-woo also falling for Da-hye, he begins to envision himself in that house, and thus the Kims as a collective start a plan for all the Kims, like Ki-jung using assumed names, to replace existing servants in the Parks' employ in orchestrating reasons for them to be fired. The most difficult to get rid of may be Moon-gwang, the Parks' housekeeper who literally came with the house - she Namgoong's housekeeper when he lived there - and thus knows all the little nooks and crannies of it better than the Parks themselves. The question then becomes how far the Kims can take this scam in their quest to become their version of the Parks.",
        Poster: "https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_SX300.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.6/10" },
            { Source: "Rotten Tomatoes", Value: "99%" },
            { Source: "Metacritic", Value: "96/100" }
        ]
    },
    {
        imdbID: "tt1345836",
        Title: "The Dark Knight Rises",
        Year: "2012",
        Runtime: "164 min",
        Director: "Christopher Nolan",
        Actors: "Christian Bale, Tom Hardy, Anne Hathaway",
        Genre: "Action, Drama, Thriller",
        Plot: "Despite his tarnished reputation after the events of The Dark Knight (2008), in which he took the rap for Dent's crimes, Batman feels compelled to intervene to assist the city and its Police force, which is struggling to cope with Bane's plans to destroy the city.",
        Poster: "https://m.media-amazon.com/images/M/MV5BMTk4ODQzNDY3Ml5BMl5BanBnXkFtZTcwODA0NTM4Nw@@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.4/10" },
            { Source: "Rotten Tomatoes", Value: "87%" },
            { Source: "Metacritic", Value: "78/100" }
        ]
    },
    {
        imdbID: "tt2584384",
        Title: "Jojo Rabbit",
        Year: "2019",
        Runtime: "108 min",
        Director: "Taika Waititi",
        Actors: "Roman Griffin Davis, Thomasin McKenzie, Scarlett Johansson",
        Genre: "Comedy, Drama, War",
        Plot: "A World War II satire that follows a lonely German boy named Jojo (Roman Griffin Davis) whose world view is turned upside down when he discovers his single mother (Scarlett Johansson) is hiding a young Jewish girl (Thomasin McKenzie) in their attic. Aided only by his idiotic imaginary friend, Adolf Hitler (Taika Waititi), Jojo must confront his blind nationalism.",
        Poster: "https://m.media-amazon.com/images/M/MV5BYmFmNmUyMjYtZTFjNS00OWQyLThhZmMtMGZkYTQ3YjY0ZDQ1XkEyXkFqcGc@._V1_SX300.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "7.9/10" },
            { Source: "Rotten Tomatoes", Value: "80%" },
            { Source: "Metacritic", Value: "58/100" }
        ]
    },
    {
        imdbID: "tt6723592",
        Title: "Tenet",
        Year: "2020",
        Runtime: "150 min",
        Director: "Christopher Nolan",
        Actors: "John David Washington, Robert Pattinson, Elizabeth Debicki",
        Genre: "Action, Sci-Fi, Thriller",
        Plot: "In a twilight world of international espionage, an unnamed CIA operative, known as The Protagonist, is recruited by a mysterious organization called Tenet to participate in a global assignment that unfolds beyond real time. The mission: prevent Andrei Sator, a renegade Russian oligarch with precognitive abilities, from starting World War III. The Protagonist will soon master the art of time inversion as a way of countering the threat that is to come.",
        Poster: "https://m.media-amazon.com/images/M/MV5BNTIzNDIxMzktMzlkMi00MmUyLWFmMjQtZDgwMjBmOGJmNTI3XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "7.3/10" },
            { Source: "Rotten Tomatoes", Value: "69%" },
            { Source: "Metacritic", Value: "69/100" }
        ]
    },
    {
        imdbID: "tt0088763",
        Title: "Back to the Future",
        Year: "1985",
        Runtime: "116 min",
        Director: "Robert Zemeckis",
        Actors: "Michael J. Fox, Christopher Lloyd, Lea Thompson",
        Genre: "Adventure, Comedy, Sci-Fi",
        Plot: "Marty McFly, a typical American teenager of the Eighties, is accidentally sent back to 1955 in a plutonium-powered DeLorean time machine invented by a slightly mad scientist. During his often hysterical, always amazing trip back in time, Marty must make sure his teenage parents-to-be meet and fall in love to get back to the future.",
        Poster: "https://m.media-amazon.com/images/M/MV5BZmM3ZjE0NzctNjBiOC00MDZmLTgzMTUtNGVlOWFlOTNiZDJiXkEyXkFqcGc@._V1_QL75_UX380_CR0,14,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.5/10" },
            { Source: "Rotten Tomatoes", Value: "96%" },
            { Source: "Metacritic", Value: "87/100" }
        ]
    },
    {
        imdbID: "tt0435761",
        Title: "Toy Story 3",
        Year: "2010",
        Runtime: "103 min",
        Director: "Lee Unkrich",
        Actors: "Tom Hanks, Tim Allen, Joan Cusack",
        Genre: "Animation, Adventure, Comedy",
        Plot: "Woody, Buzz and the whole gang are back. As their owner Andy prepares to depart for college, his loyal toys find themselves in daycare where untamed tots with their sticky little fingers do not play nice. So, it's all for one and one for all as they join Barbie's counterpart Ken, a thespian hedgehog named Mr. Pricklepants and a pink, strawberry-scented teddy bear called Lots-o'-Huggin' Bear to plan their great escape.",
        Poster: "https://m.media-amazon.com/images/M/MV5BMTgxOTY4Mjc0MF5BMl5BanBnXkFtZTcwNTA4MDQyMw@@._V1_SX300.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.3/10" },
            { Source: "Rotten Tomatoes", Value: "98%" },
            { Source: "Metacritic", Value: "92/100" }
        ]
    },
    {
        imdbID: "tt1745960",
        Title: "Top Gun: Maverick",
        Year: "2022",
        Runtime: "130 min",
        Director: "Joseph Kosinski",
        Actors: "Tom Cruise, Jennifer Connelly, Miles Teller",
        Genre: "Action, Drama",
        Plot: "After thirty years, Maverick is still pushing the envelope as a top naval aviator, but must confront ghosts of his past when he leads TOP GUN's elite graduates on a mission that demands the ultimate sacrifice.",
        Poster: "https://m.media-amazon.com/images/M/MV5BMDBkZDNjMWEtOTdmMi00NmExLTg5MmMtNTFlYTJlNWY5YTdmXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.4/10" },
            { Source: "Rotten Tomatoes", Value: "96%" },
            { Source: "Metacritic", Value: "78/100" }
        ]
    },
    {
        imdbID: "tt1675434",
        Title: "The Intouchables",
        Year: "2011",
        Runtime: "112 min",
        Director: "Olivier Nakache, Éric Toledano",
        Actors: "Omar Sy, François Cluzet, Audrey Fleurot",
        Genre: "Biography, Comedy, Drama",
        Plot: "Philippe, a wealthy quadriplegic, hires Driss, an ex-convict, as his caregiver. Despite cultural and social differences, the two form a deep friendship that transforms their lives. Through humor, empathy, and mutual respect, they navigate physical, emotional, and social challenges. The film explores friendship, personal growth, and human dignity, blending comedy and drama to highlight the transformative power of connection and understanding across divides.",
        Poster: "https://m.media-amazon.com/images/M/MV5BMTYxNDA3MDQwNl5BMl5BanBnXkFtZTcwNTU4Mzc1Nw@@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.5/10" },
            { Source: "Rotten Tomatoes", Value: "75%" },
            { Source: "Metacritic", Value: "57/100" }
        ]
    },
    {
        imdbID: "tt8579674",
        Title: "1917",
        Year: "2019",
        Runtime: "119 min",
        Director: "Sam Mendes",
        Actors: "George MacKay, Dean-Charles Chapman, Mark Strong",
        Genre: "Action, Drama, History",
        Plot: "April 1917, the Western Front. Two British soldiers are sent to deliver an urgent message to an isolated regiment. If the message is not received in time the regiment will walk into a trap and be massacred. To get to the regiment they will need to cross through enemy territory. Time is of the essence and the journey will be fraught with danger.",
        Poster: "https://m.media-amazon.com/images/M/MV5BYzkxZjg2NDQtMGVjMy00NWZkLTk0ZDEtZWE3NDYwYjAyMTg1XkEyXkFqcGc@._V1_QL75_UX380_CR0,20,380,562_.jpg",
        Ratings: [
            { Source: "Internet Movie Database", Value: "8.3/10" },
            { Source: "Rotten Tomatoes", Value: "88%" },
            { Source: "Metacritic", Value: "78/100" }
        ]
    }
];

function getAllMovies() {
    return moviesList;
}

function getMovieById(id) {
    return moviesList.find(movie => movie.imdbID === id);
}

function searchMovies(query) {
    if (!query) return [];
    query = query.toLowerCase();
    return moviesList.filter(movie => movie.Title.toLowerCase().includes(query));
}

function updateUserMenu() {
    const userArea = document.getElementById('userArea');
    if (!userArea) return;

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (currentUser && currentUser.fullname) {
        const firstName = currentUser.fullname.split(' ')[0];
        const initial = firstName.charAt(0).toUpperCase();

        userArea.innerHTML = `
            <div class="user-avatar" id="userAvatar">
                <div class="avatar-circle">${initial}</div>
                <div class="dropdown-menu" id="dropdownMenu">
                    <a href="account.html">👤 My Account</a>
                    <hr>
                    <button id="logoutBtn">🚪 Logout</button>
                </div>
            </div>
        `;

        const avatar = document.getElementById('userAvatar');
        const dropdown = document.getElementById('dropdownMenu');
        const logoutBtn = document.getElementById('logoutBtn');

        if (avatar && dropdown) {
            avatar.addEventListener('click', (e) => {
                e.stopPropagation();
                dropdown.classList.toggle('show');
            });
            document.addEventListener('click', (e) => {
                if (!avatar.contains(e.target)) {
                    dropdown.classList.remove('show');
                }
            });
        }

        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                localStorage.removeItem('currentUser');
                window.location.href = "login.html";
            });
        }
    } else {
        userArea.innerHTML = `<a href="login.html" class="login-btn">Sign In</a>`;
    }
}

function initTheme() {
    const savedTheme = localStorage.getItem('nxtwatch-theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
    }
    updateAllThemeButtons();
}

function toggleTheme() {
    const isLight = document.body.classList.toggle('light-mode');
    localStorage.setItem('nxtwatch-theme', isLight ? 'light' : 'dark');
    updateAllThemeButtons();
}

function updateAllThemeButtons() {
    const isLight = document.body.classList.contains('light-mode');
    const buttons = document.querySelectorAll('.theme-toggle-nav, .theme-toggle-btn');
    buttons.forEach(btn => {
        btn.textContent = isLight ? '🌙' : '☀️';
        btn.title = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';
    });
}

document.addEventListener('DOMContentLoaded', () => {
    updateUserMenu();
    initTheme();
});

window.addEventListener('pageshow', updateUserMenu);
