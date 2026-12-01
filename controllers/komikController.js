const db = require('../models');
const komik = db.Komik;
const penulis = db.Penulis;
const genre = db.Genre;

async function getAll(req, res) {
    try {
        const komiks = await komik.findAll({
            include: [
                {
                    model: penulis,
                    as: "penulis",
                    attributes: ["id", "nama", "email"]
                },
                {
                    model: genre,
                    as: "genre",
                    through: { attributes: [] }
                }
            ]
        });
        return res.status(200).json(komiks);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}