import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";

export default function ChartsSection() {
  const { data: monthlyData } = useQuery({
    queryKey: ["/api/analytics/monthly-spending"],
  });

  const currentDate = new Date();
  const startDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).toISOString().split('T')[0];
  const endDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).toISOString().split('T')[0];

  const { data: categoryData } = useQuery({
    queryKey: ["/api/analytics/spending-by-category"],
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatMonthlyData = (data: any[]) => {
    if (!data || data.length === 0) return [];
    return data.map(item => ({
      month: new Date(item.month + '-01').toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      amount: Number(item.amount)
    }));
  };

  const formatCategoryData = (data: any[]) => {
    if (!data || data.length === 0) return [];
    return data.map((item, index) => ({
      name: item.categoryName,
      value: Number(item.amount),
      fill: `hsl(${index * 60}, 70%, 60%)` // Generate different colors
    }));
  };

  const monthlyChartData = formatMonthlyData(monthlyData || []);
  const categoryChartData = formatCategoryData(categoryData || []);

  return (
    <div className="space-y-6">
      {/* Your accounts chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Your accounts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false}
                  tickLine={false}
                  className="text-xs text-gray-600"
                />
                <YAxis 
                  tickFormatter={formatCurrency}
                  axisLine={false}
                  tickLine={false}
                  className="text-xs text-gray-600"
                />
                <Tooltip 
                  formatter={(value: any) => [formatCurrency(value), 'Balance']}
                  labelStyle={{ color: '#374151' }}
                  contentStyle={{ 
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#60a5fa"
                  strokeWidth={2}
                  dot={{ fill: '#60a5fa', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: '#2563eb' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Categories spending bar chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryChartData}
                layout="horizontal"
                margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  type="number"
                  tickFormatter={formatCurrency}
                  axisLine={false}
                  tickLine={false}
                  className="text-xs text-gray-600"
                />
                <YAxis 
                  type="category"
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  className="text-xs text-gray-600"
                  width={100}
                />
                <Tooltip 
                  formatter={(value: any) => [formatCurrency(value), 'Spending']}
                  labelStyle={{ color: '#374151' }}
                  contentStyle={{ 
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px'
                  }}
                />
                <Legend />
                <Bar 
                  dataKey="value" 
                  fill="#60a5fa"
                  radius={[0, 4, 4, 0]}
                  name="Amount Spent"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
