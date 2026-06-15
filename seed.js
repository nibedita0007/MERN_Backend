const mongoose = require('mongoose')
const TasksModel = require('./models/Tasks')

require('dotenv').config()

const MONGO_URL = process.env.MONGO_URL

mongoose.connect(MONGO_URL)
.then(async () => {
    const task = new TasksModel({
      title: "Sovik",
      description: "Soumodip_@IEMLabs@_007"
    });

    await task.save();
    console.log("Admin added successfully!");
    process.exit();
  })
  .catch((err) => {
    console.error("Error seeding admin:", err);
    process.exit(1);
  });

