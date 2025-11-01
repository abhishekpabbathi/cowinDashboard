// Write your code here

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import './index.css'

// ✅ Local data
const data = [
  {
    vaccine_date: '31st Jul',
    dose_1: 4500000,
    dose_2: 1500000,
  },
  {
    vaccine_date: '1st Aug',
    dose_1: 1200000,
    dose_2: 500000,
  },
  {
    vaccine_date: '2nd Aug',
    dose_1: 4500000,
    dose_2: 1500000,
  },
  {
    vaccine_date: '3rd Aug',
    dose_1: 5000000,
    dose_2: 1300000,
  },
  {
    vaccine_date: '4th Aug',
    dose_1: 3000000,
    dose_2: 1000000,
  },
  {
    vaccine_date: '5th Aug',
    dose_1: 4500000,
    dose_2: 1500000,
  },
  {
    vaccine_date: '6th Aug',
    dose_1: 4000000,
    dose_2: 1200000,
  },
]

const VaccinationCoverage = () => {
  const DataFormatter = number => {
    if (number > 1000) {
      return `${(number / 1000).toString()}k`
    }
    return number.toString()
  }

  return (
    <div className="coverege-card-container">
      <h1 className="coverege-card-heading">Vaccination Coverage</h1>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 0,
            bottom: 10,
          }}
        >
          <XAxis
            dataKey="vaccine_date"
            tick={{
              stroke: 'gray',
              strokeWidth: 1,
              fontSize: 12,
            }}
          />
          <YAxis
            tickFormatter={DataFormatter}
            tick={{
              stroke: 'gray',
              strokeWidth: 0,
              fontSize: 12,
            }}
          />
          <Legend
            wrapperStyle={{
              paddingTop: '10px',
              fontSize: '12px',
            }}
          />
          <Bar dataKey="dose_1" name="Dose 1" fill="#5a8dee" barSize="20%" />
          <Bar dataKey="dose_2" name="Dose 2" fill="#f54394" barSize="20%" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default VaccinationCoverage
