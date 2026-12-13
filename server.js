
//import express
const express = require('express');
//creating app
const app = express();
//defining port
const PORT = 3000;

app.use(express.static('public'));
//read data from the form
app.use(express.urlencoded({ extended: true }));

app.post('/calculate-bmi', (req, res) => {

    //get values from the form
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (req.body.weight === '' || req.body.height === '') {
        return res.send('Please enter both weight and height.');
    }

    if (!Number.isFinite(weight) || !Number.isFinite(height)) {
        return res.send('Values must be finite numbers.');
    }

    if (weight <= 0 || height <= 0) {
        return res.send('Weight and height must be positive numbers.');
    }


    console.log('Weight:', weight);
    console.log('Height:', height);

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    let category;

    if (bmi < 18.5) {
        category = 'Underweight';
    }
    else if (bmi < 25) {
        category = 'Normal weight';
    }
    else if (bmi < 30) {
        category = 'Overweight';
    }
    else {
        category = 'Obesity';
    }

    //send result to result.html
    res.redirect(`/result.html?bmi=${bmi.toFixed(2)}&category=${encodeURIComponent(category)}`);

});

//execute the server
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});
