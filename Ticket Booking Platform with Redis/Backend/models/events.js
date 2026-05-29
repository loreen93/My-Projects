'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class events extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  events.init(
    {
      name: DataTypes.STRING,
      type: DataTypes.STRING,
      total_seats: DataTypes.STRING,
      available_seats: DataTypes.BIGINT,
      registration_end_date: DataTypes.DATE,
      status: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "events",
    }
  );
  return events;
};