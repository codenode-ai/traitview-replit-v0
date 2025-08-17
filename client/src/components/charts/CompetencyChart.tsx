import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

const mockData = [
  { name: 'Liderança', value: 23, color: '#1e40af' },
  { name: 'Comunicação', value: 19, color: '#0f766e' },
  { name: 'Trabalho em Equipe', value: 18, color: '#d97706' },
  { name: 'Adaptabilidade', value: 20, color: '#059669' },
  { name: 'Orientação a Resultados', value: 20, color: '#dc2626' },
];

export function CompetencyChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={mockData}
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {mockData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Legend 
            position="bottom"
            iconType="circle"
            wrapperStyle={{ paddingTop: '20px' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
