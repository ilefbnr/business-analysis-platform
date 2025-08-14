import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Users,
  Package,
  ShoppingCart,
  Zap,
  TrendingUp,
  MessageSquare,
  FileText,
  CheckCircle,
  AlertTriangle,
  BarChart3,
} from "lucide-react";
import { LineChart as LineChartIcon } from "lucide-react";

const BusinessDashboard = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedForce, setSelectedForce] = useState("Rivalry");

  const porterForcesConfig = [
    {
      key: "Rivalry",
      name: "Competitive Rivalry",
      icon: Users,
      color: "bg-red-500",
    },
    {
      key: "Supplier_Power",
      name: "Supplier Power",
      icon: Package,
      color: "bg-orange-500",
    },
    {
      key: "Buyer_Power",
      name: "Buyer Power",
      icon: ShoppingCart,
      color: "bg-yellow-500",
    },
    {
      key: "Threat_of_Substitute_Products",
      name: "Threat of Substitutes",
      icon: Zap,
      color: "bg-green-500",
    },
    {
      key: "Threat_of_New_Entrants",
      name: "Threat of New Entrants",
      icon: TrendingUp,
      color: "bg-blue-500",
    },
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8090/dashboard_data", {
          method: "GET",
          mode: "cors", // allow CORS requests
          headers: { "Content-Type": "application/json" },
        });
        if (response.ok) {
          const jsonData = await response.json();
          setData(jsonData);
        } else {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const prepareChartData = (labels: string[], values: number[]) => {
    return labels.map((label, index) => ({
      name: label,
      value: values[index],
    }));
  };

  const renderVisualization = (visualization: any) => {
    if (!visualization || !visualization.data) return null;
    const {
      type,
      data: { labels, values },
      description,
    } = visualization;

    if (!labels || !values || labels.length !== values.length) {
      return (
        <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <LineChartIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <h3 className="font-semibold mb-1">{description}</h3>
            <p className="text-sm text-gray-500">Invalid data format</p>
          </div>
        </div>
      );
    }

    const chartData = prepareChartData(labels, values);

    switch (type) {
      case "bar":
      case "stackedBar": // Treat stackedBar as regular bar since data is single series
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        );
      case "pie":
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        );
      case "line":
      case "multiLine": // Treat multiLine as single line since data is single series
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#8884d8"
                strokeWidth={2}
                name="Value"
              />
            </LineChart>
          </ResponsiveContainer>
        );
      default:
        return (
          <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <LineChartIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <h3 className="font-semibold mb-1">{description}</h3>
              <p className="text-sm text-gray-500">
                Visualization type not supported
              </p>
            </div>
          </div>
        );
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl">Loading dashboard...</p>
      </div>
    );
  if (!data)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-red-500">Failed to load data</p>
      </div>
    );

  const viabilityScore = 72;
  const currentForceData = data[selectedForce];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Business Analysis Dashboard
            </h1>
            <p className="text-gray-600">
              Porter's 5 Forces Analysis for:{" "}
              <span className="font-semibold">FinTech Industry</span>
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <MessageSquare className="w-4 h-4 mr-2" />
              Ask Porter Bot
            </Button>
            <Button variant="outline">
              <FileText className="w-4 h-4 mr-2" />
              Export Full Report
            </Button>
          </div>
        </div>

        {/* Porter's 5 Forces Cards */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          {porterForcesConfig.map((force, index) => {
            const forceData = data[force.key];
            const Icon = force.icon;
            const isSelected = selectedForce === force.key;
            return (
              <Card
                key={index}
                className={`hover:shadow-lg transition-all cursor-pointer ${
                  isSelected ? "ring-2 ring-blue-500" : ""
                }`}
                onClick={() => setSelectedForce(force.key)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-5 h-5 text-gray-600" />
                    <h3 className="font-semibold text-sm">{force.name}</h3>
                  </div>
                  <Badge className={`${force.color} text-white mb-2`}>
                    {forceData?.insights?.length > 0 ? "Active" : "N/A"}
                  </Badge>
                  <p className="text-xs text-gray-600">
                    {forceData?.insights?.[0]?.substring(0, 60) + "..." ||
                      "No description"}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Analysis */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {React.createElement(
                    porterForcesConfig.find((f) => f.key === selectedForce)
                      ?.icon || Users,
                    { className: "w-5 h-5" }
                  )}
                  {
                    porterForcesConfig.find((f) => f.key === selectedForce)
                      ?.name
                  }{" "}
                  - Detailed Analysis
                </CardTitle>
                <CardDescription>
                  {currentForceData?.insights?.[0] ||
                    "No description available"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="insights" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="insights">Key Insights</TabsTrigger>
                    <TabsTrigger value="data">Data Visualization</TabsTrigger>
                    <TabsTrigger value="recommendations">
                      Recommendations
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="insights" className="mt-4">
                    <div className="space-y-3">
                      {currentForceData?.insights?.map(
                        (insight: string, index: number) => (
                          <div key={index} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                            <span className="text-sm">{insight}</span>
                          </div>
                        )
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="data" className="mt-4">
                    <div className="space-y-4">
                      {currentForceData?.visualizations?.map(
                        (viz: any, index: number) => (
                          <div key={index}>
                            <h4 className="font-medium mb-3">
                              {viz.description}
                            </h4>
                            {renderVisualization(viz)}
                          </div>
                        )
                      )}
                      {!currentForceData?.visualizations?.length && (
                        <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-500">
                              No visualization data available
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="recommendations" className="mt-4">
                    <div className="space-y-3">
                      {currentForceData?.recommendations?.map(
                        (rec: string, index: number) => (
                          <div key={index} className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                            <span className="text-sm">{rec}</span>
                          </div>
                        )
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Viability Score */}
            <Card>
              <CardHeader>
                <CardTitle>Overall Viability Score</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {viabilityScore}/100
                </div>
                <Badge className="bg-green-500 text-white mb-4">
                  Good Potential
                </Badge>
                <Progress value={viabilityScore} className="mb-4" />
                <p className="text-sm text-gray-600">
                  {data.overall_summary?.key_findings?.[0]}
                </p>
              </CardContent>
            </Card>

            {/* Risk Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-500" /> Key
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {currentForceData?.recommendations
                  ?.slice(0, 2)
                  .map((rec: string, index: number) => (
                    <div
                      key={index}
                      className="p-3 bg-orange-50 border border-orange-200 rounded-lg"
                    >
                      <p className="text-sm text-gray-700">{rec}</p>
                    </div>
                  ))}
              </CardContent>
            </Card>

            {/* Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Key Findings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {data.overall_summary?.key_findings?.map(
                  (finding: string, index: number) => (
                    <div
                      key={index}
                      className="text-sm text-gray-600 pb-2 border-b border-gray-100 last:border-0"
                    >
                      {finding}
                    </div>
                  )
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessDashboard;
