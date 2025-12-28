const Home=require('../models/home');
exports.getAddHome = (req, res) => {
  res.render("add-home");
};
 
exports.postAddHome = (req, res) => {
  const {homeName,city,rating,imageUrl}=req.body;
  const home=new Home(homeName,city,rating,imageUrl);
  home.save();
  res.render("Success");
};
 