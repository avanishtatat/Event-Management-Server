const Event = require("../models/event-model");
const eventData = require("../data.json");
const connectDb = require("../config/db")

async function main() {
  await connectDb();

  console.log("Started seeding event data");

  for (let data of eventData) {
    const existingEvent = await Event.findOne({ name: data.name });

    if (existingEvent) {
      console.log(`Event: ${data.name} already exists, skipping...`);
      continue;
    }

    await Event.insertOne(data);
    console.log(`Event: ${data.name} seeded successfully`);
  }

  console.log("Seeding completed");
}

main()
.then(() => process.exit(1))
.catch(() => process.exit(1))
