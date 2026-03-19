import express from "express";
import db from "./data/db.js";
const PORT = 3000;
const app = express();
app.use(express.json());

app.get("/hosszu/:perc", (req, res) => {
  const percek = +req.params.perc;
  const edz = db
    .prepare(`SELECT nev, tipus, ido FROM edzes WHERE ido >= ?`)
    .all(percek);
  res.status(200).json({ edz, percek });
});
app.get("/vendeg", (req, res) => {
  const nev = req.query.nev;
  const edzesek = db
    .prepare(`SELECT tipus, ido FROM edzes WHERE nev == ?`)
    .all(nev);
  res.status(200).json({ nev, edzesek });
});
/*app.get("/aktiv/:darab",(req,res)=>{
    const min= +req.params.darab;
    const edzesek = db.prepare(`SELECT nev FROM edzes GROUP BY nev HAVING count(*) >= 5;`).all(min);
    res.status(200).json(edzesek)
})*/
app.put("/modosit", (req, res) => {
  const id = +req.body.azon;
  const kcal = +req.body.kaloria;
  const letezik = db.prepare(`SELECT * FROM edzes WHERE azon = ?`).get(id);
  if (!letezik) {
    res.status(404).json("Nincs ilyen edzés");
  }
  if (kaloria < 100) {
    res.status(400).json("Túl alacsony érték");
  }
  db.prepare("UPDATE edzes SET kaloria = ? WHERE azon = ?").run(kcal, id);
  res.status(200).json({ message: "Update sikeres" });
});
app.listen(PORT, () => {
  console.log("Server runs on port " + PORT);
});
