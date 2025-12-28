const registeredHomes = [];
const fs = require("fs");
const path = require("path");
const filePath = path.join(__dirname, "home.json");

module.exports = class Home {
  constructor(homeName,city,rating,imageUrl) {
    this.homeName = homeName;
    this.city = city;
    this.rating = rating;
    this.imageUrl = imageUrl;
    this.id=Math.random().toString()
  }
   
  save() {
    fs.readFile(filePath, (err, data) => {
      let homes = [];
      if (!err) {
        try { homes = JSON.parse(data); } catch { homes = []; }
      }
      homes.push(this); // store entire object
      fs.writeFile(filePath, JSON.stringify(homes, null, 2), (err) => {
        if (err) console.log(err);
      });
    });
  }

  static fetchAll(callback) {
    fs.readFile(filePath, (err, data) => {
      if (err) callback([]);
      else {
        try { callback(JSON.parse(data)); } catch { callback([]); }
      }
    });
  } 
  
  static findById(id, callback) {
    fs.readFile(filePath, (err, data) => {
        if (err) return callback(null);
        try {
            const homes = JSON.parse(data);
            const numericId = parseFloat(id); // convert string to number
            console.log('numericId',numericId);
            const home = homes.find(h => Number(h.id) === numericId);
            callback(home || null);
        } catch {
            callback(null);
        }
    });
}

  
};
