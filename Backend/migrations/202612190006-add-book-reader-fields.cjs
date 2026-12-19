"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("books", "prologue", {
      type: Sequelize.TEXT("long"),
      allowNull: true,
    });
    await queryInterface.addColumn("books", "sequel", {
      type: Sequelize.STRING(255),
      allowNull: true,
    });
    await queryInterface.addColumn("books", "published_year", {
      type: Sequelize.INTEGER,
      allowNull: true,
    });
    await queryInterface.addColumn("books", "pages", {
      type: Sequelize.INTEGER,
      allowNull: true,
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn("books", "prologue");
    await queryInterface.removeColumn("books", "sequel");
    await queryInterface.removeColumn("books", "published_year");
    await queryInterface.removeColumn("books", "pages");
  },
};
