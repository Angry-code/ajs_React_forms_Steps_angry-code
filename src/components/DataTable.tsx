import React from 'react';

interface DataTable {
    data: { 
        date: string; 
        distance: number 
    }[];
    dataDelete: (date: string) => void;
    dataChange: (date: string) => void;
}

const formatDate = (date: string): string => {
    return date.split('-').reverse().join('.');
};

const sortByDate = (data: { date: string; distance: number }[]) => {
    return data.slice().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

const Table: React.FC<DataTable> = ({ data, dataDelete, dataChange }) => {
    const sortingData = sortByDate(data);
  
    return (
    <table>
        <caption>
            <thead>
                <th>Дата (ДД.ММ.ГГ)</th>
                <th>Пройдено км</th>
                <th>Действия</th>
            </thead>
        </caption>
        <tbody>
            {sortingData.map((row) => (
                <tr key={row.date}>
                    <td>{formatDate(row.date)}</td>
                    <td>{row.distance}</td>
                    <td>
                        <button onClick={() => dataChange(row.date)}>✎</button>
                        <button onClick={() => dataDelete(row.date)}>✘</button>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
  );
};

export default Table;