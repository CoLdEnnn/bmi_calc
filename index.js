const express = require('express');
const app = express();
const port = 3000;

app.use(express.urlencoded({extended: true}));

app.get('/', (req, res) => {
    res.sendFile(__dirname + "/index.html")
});

app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <=0) {
        return res.send(`
            <p style="color: red;">Error: Please enter valid positive numbers for weight and height.</p>
            <a href="/">Back to form</a>
        `);
    }

    const bmi = weight / (height * height);

    let category;
    let color;

    if(bmi < 18.5) {
        category = "Underweight";
        color = '#00BFFF';
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = "Normal weight";
        color = '#5cb85c';
    } else if (bmi >= 25 && bmi < 29.9) {
        category = 'Overweight';
        color = '#FFC300';
    } else {
        category = 'Obese'
        color = '#D9534F'
    }

    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>BMI Result</title>
            <style>
                body {
                    font-familty: sans-ferif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                    background-color: #f4f4f9;
                }
                .result-box {
                    background: white;
                    padding: 30px;
                    border-radius: 8px;
                    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
                    text-align: center;
                }
                h2 { color: #333;}
                p { font-size: 1.1rem}
                .bmi-value {
                    font-size: 2.5rem;
                    font-weight: bold;
                    margin: 15px 0;
                }
                .bmi-category {
                    color: white;
                    background-color: ${color}; 
                    padding: 10px 20px;
                    border-radius: 5px;
                    display: inline-block;
                    font-weight: bold;
                }
                a {
                    display: block;
                    margin-top: 20px;
                    color: #5c62b8;
                    text-decoration: none;
                }
                a:hover { text-decoration: underline; color: #7d83da;}
            </style>
        </head>
        <body>
            <div class="result-box">
                <h2>Your BMI Result</h2>
                <div class="bmi-value">${bmi.toFixed(2)}</div>
                <p>Your category:</p>
                <div class="bmi-category">${category}</div>
                <a href="/">Calculate again</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(port, () => {
    console.log('The BMI calculator server has been launched....')
});