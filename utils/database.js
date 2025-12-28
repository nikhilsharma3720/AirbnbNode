// utils/database.js
const { MongoClient } = require("mongodb");

const MONGO_URI = "mongodb://nikhilSharma:Nikhil123@ac-oetqbrz-shard-00-00.v0e9d0v.mongodb.net:27017,ac-oetqbrz-shard-00-01.v0e9d0v.mongodb.net:27017,ac-oetqbrz-shard-00-02.v0e9d0v.mongodb.net:27017/?replicaSet=atlas-c92jgv-shard-0&authSource=admin&retryWrites=true&w=majority";

let _db;

const mongoConnect = async () => {
  try {
    const client = await MongoClient.connect(MONGO_URI, { useUnifiedTopology: true });
    _db = client.db(); // default database from URI
    console.log("MongoDB connected successfully");
    return _db;
  } catch (err) {
    console.error("MongoDB connection failed:", err);
    process.exit(1);
  }
};

const getDb = () => {
  if (!_db) throw new Error("Database not initialized. Call mongoConnect first!");
  return _db;
};

module.exports = { mongoConnect, getDb };
