import React, { useState, useEffect } from 'react';

interface DataItem {
    date: string;
    distance: number;
}

interface InputDataForm {
    data: DataItem | null;
    onSubmit: (date: string, distance: number) => void;
}

const InputForm: React.FC<InputDataForm> = ({ data, onSubmit }) => {
    const [date, setDate] = useState('');
    const [distance, setDistance] = useState('');

    useEffect(() => {
        if (data) {
            setDate(data.date);
            setDistance(data.distance.toString());
        }
    }, [data]);
  
    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setDate(e.target.value);
    };

    const handleDistanceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (Number(value) >= 0) {
      setDistance(value);
        }
    };

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (date && distance) {
            onSubmit(date, parseFloat(distance));
            setDate('');
            setDistance('');
        }
    };

    return (
    <form onSubmit={handleSubmit}>
        <label>
            Дата (ДД.ММ.ГГ)
            <input type="date" value={date} onChange={handleDateChange} />
        </label>
        <label>
            Пройдено км
            <input type="number" value={distance} onChange={handleDistanceChange} />
        </label>
        <button type="submit">Ок</button>
    </form>
    );
};

export default InputForm;