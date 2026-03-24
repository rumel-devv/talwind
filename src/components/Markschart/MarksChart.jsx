import React, { use } from 'react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const MarksChart = ({marksPromis}) => {
    const marksDataRes = use(marksPromis)
    const marksData = marksDataRes.data
    
const marksChartData = marksData.map(studentData => {
    const student = {
        id: studentData.id,
        name:studentData.name,
        physics: studentData.marks.physics,
        chemistry:studentData.marks.chemistry,
        math: studentData.marks.math
    }
const avg = (student.physics + student.chemistry + student.math) / 3
student.avg = avg 

    return student ;
  
})

console.log(marksChartData);
    return (
        <div>
            <BarChart width={800} height={400} data={marksChartData} >
          <XAxis dataKey={'name'}></XAxis>
           <YAxis></YAxis>
           <Bar dataKey={'avg'}></Bar>
           <Bar dataKey={'math'} fill='red'></Bar>
           <Bar dataKey={'chemistry'} fill='blue'></Bar>
            </BarChart>
        </div>
    );
};

export default MarksChart;