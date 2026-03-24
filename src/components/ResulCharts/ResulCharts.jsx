import React from 'react';
import { BarChart, Line, LineChart, XAxis, YAxis } from 'recharts';

const studentData = [
  {
    "name": "Alice Johnson",
    "physics": 85,
    "chemistry": 92,
    "math": 78
  },
  {
    "name": "Ethan Smith",
    "physics": 74,
    "chemistry": 81,
    "math": 89
  },
  {
    "name": "Maya Patel",
    "physics": 90,
    "chemistry": 88,
    "math": 95
  },
  {
    "name": "Liam O'Connor",
    "physics": 68,
    "chemistry": 75,
    "math": 70
  },
  {
    "name": "Sophia Chen",
    "physics": 92,
    "chemistry": 94,
    "math": 99
  },
  {
    "name": "Noah Williams",
    "physics": 81,
    "chemistry": 79,
    "math": 84
  },
  {
    "name": "Isabella Garcia",
    "physics": 77,
    "chemistry": 85,
    "math": 82
  },
  {
    "name": "Lucas Brown",
    "physics": 88,
    "chemistry": 82,
    "math": 91
  },
  {
    "name": "Mia Martinez",
    "physics": 73,
    "chemistry": 70,
    "math": 76
  },
  {
    "name": "James Wilson",
    "physics": 95,
    "chemistry": 91,
    "math": 88
  }
]

const ResulCharts = () => {
    return (
        <div className='p-2.5 md:p-10 '>
            <LineChart width={700} height={500} data={studentData}>
           <XAxis dataKey={'name'} ></XAxis>
           <YAxis></YAxis>
          <Line dataKey='physics' stroke='red' ></Line>
          <Line dataKey={'chemistry'} stroke='blue'></Line>
          <Line dataKey='math' ></Line>
           </LineChart>
        </div>
    );
};

export default ResulCharts;