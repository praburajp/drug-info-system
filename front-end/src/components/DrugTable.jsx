import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Table, Form, Button } from 'react-bootstrap';

export default function DrugTable({ columns = [], data = [], companies = [], filterCompany, onFilterCompany }) {
    const [serverData, setServerData] = useState([]);
    const [companyList, setCompanyList] = useState([]);


    useEffect(() => {
        setServerData(data);
    }, [data]);


    useEffect(() => {
        setCompanyList(companies);
    }, [companies]);


    useEffect(() => {
        async function fetchFiltered() {
            const all = await api.getDrugs(filterCompany || undefined);
            setServerData(all.data);
        }
        fetchFiltered();
    }, [filterCompany]);


    const rows = serverData.map((d, idx) => ({
        id: idx + 1,
        code: d.code,
        name: `${d.genericName} (${d.brandName})`,
        company: d.company,
        launchDate: d.launchDate
    }));
    function formatDate(iso) {
        if (!iso) return '';
        try {
            const date = new Date(iso);
            return new Intl.DateTimeFormat(undefined, { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date);
        } catch (e) {
            return iso;
        }
    }


    return (
        <div>
            <Form.Group className="mb-3" style={{ maxWidth: '240px' }}>
                <Form.Label>Filter by company</Form.Label>
                <Form.Select
                    value={filterCompany || ''}
                    onChange={(e) => onFilterCompany(e.target.value)}
                    data-testid="company-select"
                    size="sm"
                >
                    <option value="">All companies</option>
                    {companyList.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </Form.Select>
            </Form.Group>

            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        {columns?.map(col => (
                            <th key={col.key}>{col.label}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, i) => (
                        <tr key={i}>
                            <td>{row.id}</td>
                            <td>{row.code}</td>
                            <td>{row.name}</td>
                            <td>
                                <Button
                                    variant="link"
                                    className="p-0 text-decoration-none"
                                    onClick={() => onFilterCompany(row.company)}
                                    data-testid={`company-cell-${i}`}
                                >
                                    {row.company}
                                </Button>
                            </td>
                            <td>{formatDate(row.launchDate)}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
}