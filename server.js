import express from "express";
import { Pool } from "pg";

const app = express();
app.use(express.json());

const main = async () => {
  try {
    const pool = new Pool({
      user: "user",
      password: "user",
      database: "postgres",
      host: "localhost",
      port: 3003,
    });

    const db = pool;
pool.connect().then(() => {console.log("is cone")}).catch(() => {console.log("no")})

    const createTableBooks = `
      CREATE TABLE IF NOT EXISTS livres (
        id SERIAL PRIMARY KEY,
        name VARCHAR(20) NOT NULL,
        author_name VARCHAR(100),
        is_available BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    await db.query(createTableBooks);

  
    app.get("/livres", async (req, res) => {
      try {
        const result = await db.query("SELECT * FROM livres");
        res.status(200).json(result.rows);
      } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Error fetching books" });
      }
    });
     app.post("/livres",async (req , res)=>{
        try{
            const {name,isAvailable,authorName} = req.body 
            const insertquery = `INSERT INTO livres (name , author_name ,is_available )
            VALUES ($1 , $2 , $3);`
            db.query(insertquery,[name , authorName ,isAvailable])
            res.status(201).json({message : 'rah t7at'})
        }catch(error){
            consle.log("eeeeeerrrrrrrrrrrrr")
            res.status(403).json({error: 'ERROR Occurd please provide all information needed'})
        }
    })
   

    app.listen(3020, () => {
      console.log("Server running on port 3020");
    });

  } catch (error) {
    console.log({ err: error.message });
  }
};

main();