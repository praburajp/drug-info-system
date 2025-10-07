const request = require('supertest');
const fs = require('fs');
const path = require('path');
const app = require('../index');

const DATA_FILE = path.join(__dirname, '../data/drugData.json');

describe('Drug API', () => {

    let originalData;

    beforeAll(() => {
        originalData = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    });

    afterAll(() => {
        fs.writeFileSync(DATA_FILE, JSON.stringify(originalData, null, 2));
    });

    test('GET /api/config returns table configuration', async () => {
        const res = await request(app).get('/api/config');
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('columns');
        expect(res.body.columns.length).toBe(5);
        expect(res.body.columns[0].key).toBe('id');
    });

    test('GET /api/drugs returns all drugs sorted by launchDate', async () => {
        const res = await request(app).get('/api/drugs');
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('data');
        expect(res.body).toHaveProperty('companies');

        const data = res.body.data;
        for (let i = 1; i < data.length; i++) {
            const prevDate = new Date(data[i - 1].launchDate);
            const currDate = new Date(data[i].launchDate);
            expect(prevDate.getTime()).toBeGreaterThanOrEqual(currDate.getTime());
        }
    });

    test('GET /api/drugs with company query filters data correctly', async () => {
        const company = originalData[0].company;
        const res = await request(app).get(`/api/drugs?company=${encodeURIComponent(company)}`);
        expect(res.statusCode).toBe(200);
        expect(res.body.data.every(d => d.company === company)).toBe(true);
    });

    test('GET /api/drugs returns unique sorted companies', async () => {
        const res = await request(app).get('/api/drugs');
        const companies = res.body.companies;
        expect(companies).toEqual([...new Set(companies)].sort());
    });

    test('Handles empty data file gracefully', async () => {
        fs.writeFileSync(DATA_FILE, '[]');
        const res = await request(app).get('/api/drugs');
        expect(res.statusCode).toBe(200);
        expect(res.body.data).toEqual([]);
        expect(res.body.companies).toEqual([]);
    });

});
