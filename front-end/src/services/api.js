import axios from 'axios';

const BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000/api';

export default {
    async getConfig() {
        const r = await axios.get(`${BASE}/config`);
        return r.data;
    },
    async getDrugs(company) {
        const url = `${BASE}/drugs` + (company ? `?company=${encodeURIComponent(company)}` : '');
        const r = await axios.get(url);
        return r.data;
    }
};