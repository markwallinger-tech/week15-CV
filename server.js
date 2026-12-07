const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (request, response) => {

    const jsonFilePath = path.join(__dirname, 'data', 'person.json');

    fs.readFile(jsonFilePath, (error, dataFromFile) => {
        if (error) {
            console.error('Failed to read from file', error);
            return response.status(500).send('Failed to read CV data');
        }

        try {
            const jsonData = JSON.parse(dataFromFile);
            response.render('index', { person: jsonData });
        } catch (parseError) {
            console.error('Failed to parse JSON file', parseError);
            return response.status(500).send('Invalid CV data');
        }
    });

});

app.listen(PORT, () => {
    console.log('Server is running on port: ' + PORT);
});
