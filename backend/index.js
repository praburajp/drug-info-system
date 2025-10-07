const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'data', 'drugData.json');

function loadData() {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const arr = JSON.parse(raw);
    return arr.map((d, idx) => ({
        id: idx + 1,
        code: d.code,
        genericName: d.genericName,
        brandName: d.brandName,
        company: d.company,
        launchDate: d.launchDate
    }));
}

app.get('/api/config', (req, res) => {
    const config = {
        columns: [
            { key: 'id', label: 'Id' },
            { key: 'code', label: 'Code' },
            { key: 'name', label: 'Name' },
            { key: 'company', label: 'Company' },
            { key: 'launchDate', label: 'Launch Date' }
        ]
    };
    res.json(config);
});

app.get('/api/drugs', (req, res) => {
    const { company } = req.query;
    let data = loadData();
    data.sort((a, b) => new Date(b.launchDate) - new Date(a.launchDate));
    if (company) {
        data = data.filter(d => d.company === company);
    }
    const companies = [...new Set(loadData().map(d => d.company))].sort();
    res.json({ data, companies });
});

if (require.main === module) {
    const port = process.env.PORT || 4000;
    app.listen(port, () => console.log(`Backend listening on ${port}`));
}

module.exports = app;
