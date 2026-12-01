module.exports = (sequelize, DataTypes) => {
    const Genre = sequelize.define('Genre', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false
        }
    },
    {
        tableName: 'genres',
        timestamps: false
    });
    Genre.associate = (models) => {
        Genre.belongsToMany(models.Komik, {
            through: 'komik_genre',
            foreignKey: 'genre_id',
            otherKey: 'komik_id',
            as: 'komik'
        });
    };
    return Genre;
};