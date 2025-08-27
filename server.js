require("dotenv").config();
const mongoose = require("mongoose");
const Person = require("./models/Person");

async function main() {
  try {
    // 🔹 Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB\n");

    // 🔹 Step 1: Save a single person
    const person = new Person({
      name: "John Doe",
      age: 25,
      favoriteFoods: ["Pizza", "Pasta"],
    });
    await person.save();
    console.log("Saved Person:", person, "\n");

    // 🔹 Step 2: Insert many people
    const arrayOfPeople = [
      { name: "Mary", age: 30, favoriteFoods: ["Burger", "Sushi"] },
      { name: "Jane", age: 22, favoriteFoods: ["Tacos"] },
      { name: "Mary", age: 27, favoriteFoods: ["Salad"] },
    ];
    const people = await Person.insertMany(arrayOfPeople);
    console.log("Created People:", people, "\n");

    // 🔹 Step 3: Find all people named Mary
    const marys = await Person.find({ name: "Mary" });
    console.log("Found People Named Mary:", marys, "\n");

    // 🔹 Step 4: Find one person who likes Sushi
    const sushiLover = await Person.findOne({ favoriteFoods: "Sushi" });
    console.log("Found Person Who Likes Sushi:", sushiLover, "\n");

    // 🔹 Step 5: Find by ID
    const personId = person._id;
    const foundById = await Person.findById(personId);
    console.log("Found by ID:", foundById, "\n");

    // 🔹 Step 6: Update person by adding a food
    foundById.favoriteFoods.push("Hamburger");
    await foundById.save();
    console.log("Updated Person (added Hamburger):", foundById, "\n");

    // 🔹 Step 7: Update age using updateOne
    await Person.updateOne({ name: "John Doe" }, { age: 20 });
    const updatedJohn = await Person.findOne({ name: "John Doe" });
    console.log("Updated John's Age:", updatedJohn, "\n");

    // 🔹 Step 8: Remove by ID
    console.log("Step 8: Removing John by ID...");
    const removedPerson = await Person.findByIdAndDelete(personId);
    console.log("✅ Removed Person:", removedPerson, "\n");

    // 🔹 Step 9: Delete many Marys
    console.log("Step 9: Removing all Marys...");
    const removedMarys = await Person.deleteMany({ name: "Mary" });
    console.log("✅ Removed Marys:", removedMarys, "\n");

    // 🔹 Step 10: Chain query helpers
    const chainResult = await Person.find({ favoriteFoods: "Burger" })
      .sort({ name: 1 })
      .limit(2)
      .select("name age");

    console.log("Chained Query Result:", chainResult, "\n");

    // 🔹 Close connection
    mongoose.connection.close();
    console.log("🔒 Connection closed.");
  } catch (err) {
    console.error("❌ MongoDB operation error:", err);
  }
}

// Run main()
main();
