import React, { use } from 'react';
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const MarksChart = ({ marksPromise }) => {
    const rawData = use(marksPromise);

    if (!Array.isArray(rawData)) {
        return <p className="text-center text-red-500">Data format error.</p>;
    }

    const gymChartData = rawData.map(memberData => {
        const stats = memberData.workout_stats || memberData.marks || {}; 
        return {
            id: memberData.member_id || memberData.student_id,
            name: memberData.name,
            calories: stats.calories || 0, 
            duration: stats.duration || 0,
        };
    });

    return (
        // SOLUTION: marginBottom বাড়িয়ে '60px' করা হয়েছে যাতে নিচের চার্টের সাথে লেগে না যায়
        <div style={{ width: '100%', height: 350, marginBottom: '60px' }}>
             <h3 style={{textAlign: 'center', color: '#555', marginBottom: '20px'}}>Workout Stats</h3>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={gymChartData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    {/* Legend যাতে কেটে না যায়, তাই wrapperStyle দেওয়া যেতে পারে, অথবা শুধু মার্জিন বাড়ালেই হবে */}
                    <Legend verticalAlign="bottom" height={36}/> 
                    <Bar dataKey="calories" fill='red' name="Calories" />
                    <Bar dataKey="duration" fill='blue' name="Duration (min)" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default MarksChart;