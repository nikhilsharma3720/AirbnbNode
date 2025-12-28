const Home=require('../models/home');
exports.getHomeDetails = (req, res, next) => {
    const homeId = req.params.homeId;

    Home.findById(homeId, (home) => {
        console.log('Home', home);

        if (!home) {
            return res.status(404).send('Home not found!');
        }

        // Pass the home object to the EJS template
        res.render('homeDetails', { home });
    });
};
