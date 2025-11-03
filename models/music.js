module.exports = (sequelize, DataTypes) => {
    const music = sequelize.define('music', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        nama_lagu: {
            type: DataTypes.STRING,
        },
        author: {
            type: DataTypes.STRING,
        },
        tahun: {
            type: DataTypes.STRING,
        },
        genre: {
            type: DataTypes.STRING,
        }
    });
    return music;
} 
