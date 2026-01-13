import React from 'react';
import { Line, LineChart, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';

// জিম মেম্বারদের প্রোগ্রেস ডাটা
const gymProgressData = [
    { "member_id": 1, "name": "Alice", "weight": 65, "muscle_mass": 40, "fat_percentage": 20 },
    { "member_id": 2, "name": "Bob", "weight": 75, "muscle_mass": 55, "fat_percentage": 15 },
    { "member_id": 3, "name": "Charlie", "weight": 80, "muscle_mass": 50, "fat_percentage": 25 },
    { "member_id": 4, "name": "David", "weight": 70, "muscle_mass": 48, "fat_percentage": 18 },
    { "member_id": 5, "name": "Eva", "weight": 55, "muscle_mass": 38, "fat_percentage": 22 },
    { "member_id": 6, "name": "Frank", "weight": 85, "muscle_mass": 60, "fat_percentage": 12 },
    { "member_id": 7, "name": "Grace", "weight": 60, "muscle_mass": 42, "fat_percentage": 19 },
    { "member_id": 8, "name": "Hank", "weight": 90, "muscle_mass": 65, "fat_percentage": 28 },
    { "member_id": 9, "name": "Ivy", "weight": 58, "muscle_mass": 39, "fat_percentage": 21 },
    { "member_id": 10, "name": "Jack", "weight": 78, "muscle_mass": 52, "fat_percentage": 16 }
];

const ResultsChart = () => {
    return (
        // মেইন ডিভের নিচেও একটু মার্জিন দেওয়া হলো যাতে অন্য চার্ট থেকে আলাদা থাকে
        <div style={{ width: '100%', height: 400, marginBottom: '50px' }}>
            
            {/* এখানে marginBottom: '20px' যোগ করা হয়েছে */}
            <h3 style={{
                textAlign: 'center', 
                color: '#555', 
                marginBottom: '20px', 
                marginTop: '20px',
                fontWeight: 'bold'
            }}>
                Member Weight vs Muscle Mass
            </h3>

            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={gymProgressData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="weight" stroke="#8884d8" name="Weight (kg)" />
                    <Line type="monotone" dataKey="muscle_mass" stroke="red" name="Muscle Mass (kg)" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ResultsChart;