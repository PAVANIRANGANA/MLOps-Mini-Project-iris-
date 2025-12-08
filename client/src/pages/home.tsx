import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { 
  Form, FormControl, FormDescription, FormField, FormItem, FormLabel 
} from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PipelineView } from "@/components/PipelineView";
import { predictIris, type PredictionResult } from "@/lib/iris-model";
import { Activity, BarChart3, Cloud, Terminal, Github } from "lucide-react";
import generatedHero from "@assets/generated_images/minimalist_abstract_data_flow_background.png";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';

interface FormData {
  sepalLength: number;
  sepalWidth: number;
  petalLength: number;
  petalWidth: number;
}

export default function Home() {
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isInferencing, setIsInferencing] = useState(false);

  const form = useForm<FormData>({
    defaultValues: {
      sepalLength: 5.1,
      sepalWidth: 3.5,
      petalLength: 1.4,
      petalWidth: 0.2,
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsInferencing(true);
    
    // Simulate API latency
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const prediction = predictIris(
      data.sepalLength,
      data.sepalWidth,
      data.petalLength,
      data.petalWidth
    );
    
    setResult(prediction);
    setIsInferencing(false);
  };

  const chartData = result ? [
    { name: 'Setosa', value: result.probabilities.Setosa },
    { name: 'Versicolor', value: result.probabilities.Versicolor },
    { name: 'Virginica', value: result.probabilities.Virginica },
  ] : [];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Hero Section */}
      <div className="relative h-[300px] w-full overflow-hidden border-b">
        <div className="absolute inset-0 bg-blue-900/10 z-10" />
        <img 
          src={generatedHero} 
          alt="MLOps Pipeline" 
          className="w-full h-full object-cover object-center opacity-40 blur-[1px]"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 space-y-4">
          <Badge variant="outline" className="bg-background/80 backdrop-blur-sm px-4 py-1 border-primary/20 text-primary">
            v1.0.2-stable
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-center bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
            Iris Model Inference
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl text-center px-4">
            End-to-end MLOps demonstration pipeline with random forest classification
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 -mt-10 relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Controls */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="shadow-lg border-primary/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Model Input
                </CardTitle>
                <CardDescription>
                  Adjust flower measurements to generate a prediction.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    
                    {/* Sepal Length */}
                    <FormField
                      control={form.control}
                      name="sepalLength"
                      render={({ field }) => (
                        <FormItem>
                          <div className="flex justify-between items-center mb-2">
                            <FormLabel>Sepal Length (cm)</FormLabel>
                            <span className="font-mono text-sm text-muted-foreground bg-muted px-2 py-0.5 rounded">
                              {field.value.toFixed(1)}
                            </span>
                          </div>
                          <FormControl>
                            <Slider
                              min={4.0} max={8.0} step={0.1}
                              value={[field.value]}
                              onValueChange={(vals) => field.onChange(vals[0])}
                              className="py-2"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    {/* Sepal Width */}
                    <FormField
                      control={form.control}
                      name="sepalWidth"
                      render={({ field }) => (
                        <FormItem>
                          <div className="flex justify-between items-center mb-2">
                            <FormLabel>Sepal Width (cm)</FormLabel>
                            <span className="font-mono text-sm text-muted-foreground bg-muted px-2 py-0.5 rounded">
                              {field.value.toFixed(1)}
                            </span>
                          </div>
                          <FormControl>
                            <Slider
                              min={2.0} max={4.5} step={0.1}
                              value={[field.value]}
                              onValueChange={(vals) => field.onChange(vals[0])}
                              className="py-2"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    {/* Petal Length */}
                    <FormField
                      control={form.control}
                      name="petalLength"
                      render={({ field }) => (
                        <FormItem>
                          <div className="flex justify-between items-center mb-2">
                            <FormLabel>Petal Length (cm)</FormLabel>
                            <span className="font-mono text-sm text-muted-foreground bg-muted px-2 py-0.5 rounded">
                              {field.value.toFixed(1)}
                            </span>
                          </div>
                          <FormControl>
                            <Slider
                              min={1.0} max={7.0} step={0.1}
                              value={[field.value]}
                              onValueChange={(vals) => field.onChange(vals[0])}
                              className="py-2"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    {/* Petal Width */}
                    <FormField
                      control={form.control}
                      name="petalWidth"
                      render={({ field }) => (
                        <FormItem>
                          <div className="flex justify-between items-center mb-2">
                            <FormLabel>Petal Width (cm)</FormLabel>
                            <span className="font-mono text-sm text-muted-foreground bg-muted px-2 py-0.5 rounded">
                              {field.value.toFixed(1)}
                            </span>
                          </div>
                          <FormControl>
                            <Slider
                              min={0.1} max={2.5} step={0.1}
                              value={[field.value]}
                              onValueChange={(vals) => field.onChange(vals[0])}
                              className="py-2"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={isInferencing}
                      size="lg"
                    >
                      {isInferencing ? (
                        <>Processing...</>
                      ) : (
                        <>
                          <Terminal className="w-4 h-4 mr-2" />
                          Run Inference
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            <Card className="bg-muted/30">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <Github className="w-4 h-4" />
                  <a href="#" className="hover:underline">View Source on GitHub</a>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                  <Cloud className="w-4 h-4" />
                  <span>Deployed on Render</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Results & Viz */}
          <div className="lg:col-span-2 space-y-6">
            <PipelineView />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Prediction Card */}
              <Card className="h-full border-primary/20 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <BarChart3 className="w-24 h-24" />
                </div>
                <CardHeader>
                  <CardTitle>Prediction Result</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center min-h-[200px]">
                  <AnimatePresence mode="wait">
                    {result ? (
                      <motion.div
                        key="result"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center space-y-4"
                      >
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
                          <span className="text-3xl">🌸</span>
                        </div>
                        <div>
                          <h3 className="text-3xl font-bold text-primary">
                            Iris {result.predictedClass}
                          </h3>
                          <p className="text-muted-foreground font-mono mt-1">
                            Confidence: {(result.confidence * 100).toFixed(1)}%
                          </p>
                        </div>
                        <div className="flex gap-2 justify-center mt-4">
                          <Badge variant="secondary">class_id: {
                            result.predictedClass === 'Setosa' ? 0 : 
                            result.predictedClass === 'Versicolor' ? 1 : 2
                          }</Badge>
                          <Badge variant="outline">latency: 45ms</Badge>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center text-muted-foreground"
                      >
                        <p>Waiting for input...</p>
                        <p className="text-sm mt-2">Adjust sliders and click Run Inference</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>

              {/* Confidence Chart */}
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-base">Class Probabilities</CardTitle>
                </CardHeader>
                <CardContent className="h-[250px] w-full">
                  {result ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 12 }} />
                        <Tooltip 
                          cursor={{ fill: 'transparent' }}
                          contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={
                              entry.name === result.predictedClass 
                                ? 'hsl(var(--primary))' 
                                : 'hsl(var(--muted-foreground) / 0.3)'
                            } />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-muted-foreground/50 text-sm">
                      No data available
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Logs Terminal */}
            <Card className="bg-slate-950 text-slate-50 font-mono text-sm shadow-inner">
              <CardHeader className="py-3 border-b border-slate-800">
                <CardTitle className="text-xs uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Terminal className="w-3 h-3" />
                  System Logs
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 h-[150px] overflow-y-auto space-y-1">
                <div className="text-slate-500">
                  [{new Date().toLocaleTimeString()}] System initialized.
                </div>
                <div className="text-slate-500">
                  [{new Date().toLocaleTimeString()}] Model loaded: iris_rf_pipeline.joblib
                </div>
                {result && (
                  <>
                    <div className="text-blue-400">
                      [{new Date().toLocaleTimeString()}] POST /predict - 200 OK
                    </div>
                    <div className="text-slate-400 pl-4">
                      Payload: {JSON.stringify({ 
                        instances: [[
                          form.getValues().sepalLength, 
                          form.getValues().sepalWidth, 
                          form.getValues().petalLength, 
                          form.getValues().petalWidth
                        ]] 
                      })}
                    </div>
                    <div className="text-green-400 pl-4">
                      Result: {result.predictedClass} ({(result.confidence * 100).toFixed(1)}%)
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
