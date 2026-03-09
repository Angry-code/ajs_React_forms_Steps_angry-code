import React, { useState } from 'react';
import InputForm from './InputForm';
import Table from './DataTable';
import './AccountingTraining.css';

interface DataAccounting {
    date: string;
    distance: number;
}

const Accounting: React.FC = () => {
    const [data, setData] = useState<DataAccounting[]>([]);
    const [editingData, setEditingItem] = useState<DataAccounting | null>(null);

    const handleSubmit = (date: string, distance: number) => {
        if (editingData) {
            const changedData = data.map((el) =>
                el.date === editingData.date ? { ...el, date, distance } : el
            );
            setData(changedData);
            setEditingItem(null);
        } else {
            const existingDate = data.find((el) => el.date === date);
            if (existingDate) {
                const newData = data.map((el) =>
                    el.date === date ? { ...el, distance: el.distance + distance } : el
                );
                setData(newData);
            } else {
                setData([...data, { date, distance }]);
            }
        }

    };

    const handleDeletion = (date: string) => {
        const newData = data.filter((item) => item.date !== date);
        setData(newData);
    };

    const handleEdition = (date: string) => {
        const dataToEdit = data.find((item) => item.date === date);
        if (dataToEdit) {
            setEditingItem(dataToEdit);
        }
    };

    return (
        <div className="container">
            <h1>УЧЕТ ТРЕНИРОВОК</h1>
            <InputForm data={editingData} onSubmit={handleSubmit} />
            <Table data={data} dataDelete={handleDeletion} dataChange={handleEdition} />
        </div>
    );
};

export default Accounting;