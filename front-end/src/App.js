import React, { useEffect, useState } from 'react';
import DrugTable from './components/DrugTable';
import api from './services/api';


export default function App() {
  const [config, setConfig] = useState(null);
  const [drugsData, setDrugsData] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [filterCompany, setFilterCompany] = useState('');

  async function load() {
    const cfg = await api.getConfig();
    setConfig(cfg);
    const res = await api.getDrugs();
    setDrugsData(res.data);
    setCompanies(res.companies);
  }


  useEffect(() => {
    load();
  }, []);


  return (
    <>
      <h2>Drug Info</h2>
      <div>
        <DrugTable
          columns={config?.columns}
          data={drugsData}
          companies={companies}
          filterCompany={filterCompany}
          onFilterCompany={setFilterCompany}
        />
      </div>
    </>
  );
}