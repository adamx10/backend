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
    });
    app.get("/livres/:id" , async (req , res) => {
      const {id}= req.params
      try{
        const result = await db.query(`SELECT * FROM livres WHERE  id =$1`,[id])
      if(result.rows.length === 0){
        return res.status(400).json({error : err.message})
      }
        res.status(200).json(result.rows[0])
      }catch(error){
        console.log("not")
        res.status(404).json({message : `ERROR Occurd please provide all information needed` })
      }
    });
    app.put("/livres/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, authorName, isAvailable } = req.body;

    const updateQuery = `
      UPDATE livres
      SET
        name = $1,
        author_name = $2,
        is_available = $3
      WHERE id = $4;
    `;

    const result = await db.query(updateQuery, [
      name,
      authorName,
      isAvailable,
      id,
    ]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json({ message: "Book updated successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error updating book" });
  }
});
app.delete("/livres/:id", async (req ,res) => {
   
  try{
   const {id} = req.params;
  
   const Delete = await db.query(`DELETE  FROM livres WHERE  id =$1`,[id]);
   if (Delete.rowCount === 0){
    return  res.status(404).json({ message: "Book not found" });
   }
    res.status(200).json({ message: "Book deleted successfully" });


  }catch(errr){
    console.log(error);
    res.status(500).json({error:err.message})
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