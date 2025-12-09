import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PipelineView } from "@/components/PipelineView";
import { predictIris, type PredictionResult } from "@/lib/iris-model";
import {
  Activity,
  BarChart3,
  Cloud,
  Terminal,
  Github,
  Sparkles,
} from "lucide-react";
import generatedHero from "@assets/generated_images/minimalist_abstract_data_flow_background.png";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

// 🌸 flower images – NOTE: relative path from src/pages/home.tsx
import irisSetosaImg from "../assets/iris/iris-setosa.png";
import irisVersicolorImg from "../assets/iris/iris-versicolor.png";
import irisVirginicaImg from "../assets/iris/iris-virginica.png";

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
    await new Promise((resolve) => setTimeout(resolve, 600));

    const prediction = predictIris(
      data.sepalLength,
      data.sepalWidth,
      data.petalLength,
      data.petalWidth
    );

    setResult(prediction);
    setIsInferencing(false);
  };

  const chartData = result
    ? [
        { name: "Setosa", value: result.probabilities.Setosa },
        { name: "Versicolor", value: result.probabilities.Versicolor },
        { name: "Virginica", value: result.probabilities.Virginica },
      ]
    : [];

  // choose image based on predicted class
  const flowerImage =
    result?.predictedClass === "Setosa"
      ? irisSetosaImg
      : result?.predictedClass === "Versicolor"
      ? irisVersicolorImg
      : result
      ? irisVirginicaImg
      : null;

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Soft gradient blobs in the background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-16 h-72 w-72 rounded-full bg-sky-500/25 blur-3xl" />
        <div className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />
      </div>

      {/* Hero Section */}
      <div className="relative h-[260px] w-full overflow-hidden border-b border-border/60 bg-gradient-to-r from-slate-900 via-slate-950 to-sky-950">
        <img
          src={generatedHero}
          alt="MLOps Pipeline"
          className="w-full h-full object-cover object-center opacity-30 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-950/85 to-sky-950/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full max-w-6xl px-4 md:px-8 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3">
                <Badge className="bg-sky-500/20 text-sky-100 border-sky-400/40">
                  v1.0.2 • stable
                </Badge>
                <Badge
                  variant="outline"
                  className="border-emerald-400/40 text-emerald-200"
                >
                  Deployed · Live
                </Badge>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-50">
                Iris Intelligence Lab
              </h1>
              <p className="text-slate-300 max-w-xl text-sm md:text-base">
                A production-style MLOps pipeline for real-time flower species
                prediction, showcasing automated training, build, registry and
                cloud deployment.
              </p>
              <div className="flex flex-wrap gap-3 text-xs text-slate-300/90">
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/70 px-3 py-1 border border-slate-700/70">
                  <Sparkles className="w-3 h-3 text-sky-300" />
                  Random Forest · CI/CD · Docker · Render
                </span>
              </div>
            </div>

            {/* Small status card in hero */}
            <Card className="flex-1 max-w-sm bg-slate-900/60 border-slate-700/80 backdrop-blur-xl shadow-2xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-slate-100">
                  Latest Pipeline Snapshot
                </CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  Visual overview of the latest successful run.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Last Train</span>
                  <span>2 mins ago</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Environment</span>
                  <span>production</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Model</span>
                  <span>iris_rf_pipeline.joblib</span>
                </div>
                <Separator className="bg-slate-700/70" />
                <div className="flex gap-1 text-[10px] flex-wrap">
                  <Badge className="bg-emerald-500/20 text-emerald-200 border-emerald-400/40">
                    Train ✓
                  </Badge>
                  <Badge className="bg-amber-400/20 text-amber-100 border-amber-400/40">
                    Build ✓
                  </Badge>
                  <Badge className="bg-fuchsia-400/20 text-fuchsia-100 border-fuchsia-400/40">
                    Registry ✓
                  </Badge>
                  <Badge className="bg-sky-500/20 text-sky-100 border-sky-400/40">
                    Deploy ✓
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <motion.div
        className="container mx-auto px-4 py-8 -mt-8 relative z-10"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Controls */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="shadow-2xl border-primary/30 bg-background/70 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Activity className="w-10 h-10 text-primary" />
                  Input Playground
                </CardTitle>
                <CardDescription className="text-xs">
                  Move the sliders to simulate different flower measurements
                  and generate live predictions.
                </CardDescription>
              </CardHeader>
              {/* 🔵 Circle surface for Input Playground */}
              <CardContent className="flex justify-center">
                <Form {...form}>
                  <div className="w-110 h-110 rounded-full border border-primary/30 bg-primary/5 shadow-inner flex flex-col justify-center px-6 gap-4">
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-4"
                    >
                      {/* Sepal Length */}
                      <FormField
                        control={form.control}
                        name="sepalLength"
                        render={({ field }) => (
                          <FormItem>
                            <div className="flex justify-between items-center mb-1">
                              <FormLabel className="text-xs">
                                Sepal Length (cm)
                              </FormLabel>
                              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                                {field.value.toFixed(1)}
                              </span>
                            </div>
                            <FormControl>
                              <Slider
                                min={4.0}
                                max={8.0}
                                step={0.1}
                                value={[field.value]}
                                onValueChange={(vals) =>
                                  field.onChange(vals[0])
                                }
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
                            <div className="flex justify-between items-center mb-1">
                              <FormLabel className="text-xs">
                                Sepal Width (cm)
                              </FormLabel>
                              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                                {field.value.toFixed(1)}
                              </span>
                            </div>
                            <FormControl>
                              <Slider
                                min={2.0}
                                max={4.5}
                                step={0.1}
                                value={[field.value]}
                                onValueChange={(vals) =>
                                  field.onChange(vals[0])
                                }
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
                            <div className="flex justify-between items-center mb-1">
                              <FormLabel className="text-xs">
                                Petal Length (cm)
                              </FormLabel>
                              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                                {field.value.toFixed(1)}
                              </span>
                            </div>
                            <FormControl>
                              <Slider
                                min={1.0}
                                max={7.0}
                                step={0.1}
                                value={[field.value]}
                                onValueChange={(vals) =>
                                  field.onChange(vals[0])
                                }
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
                            <div className="flex justify-between items-center mb-1">
                              <FormLabel className="text-xs">
                                Petal Width (cm)
                              </FormLabel>
                              <span className="font-mono text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                                {field.value.toFixed(1)}
                              </span>
                            </div>
                            <FormControl>
                              <Slider
                                min={0.1}
                                max={2.5}
                                step={0.1}
                                value={[field.value]}
                                onValueChange={(vals) =>
                                  field.onChange(vals[0])
                                }
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button
                          type="submit"
                          className="w-full justify-center bg-gradient-to-r from-primary to-sky-500 text-primary-foreground shadow-lg shadow-primary/30"
                          disabled={isInferencing}
                          size="sm"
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
                      </motion.div>
                    </form>
                  </div>
                </Form>
              </CardContent>
              <CardFooter className="pt-2 flex flex-wrap gap-2 justify-between text-[11px] text-muted-foreground">
                <span>Random forest · 3-class classifier</span>
                <span>Latency target: &lt; 80 ms</span>
              </CardFooter>
            </Card>

            <Card className="bg-background/70 border-border/60 backdrop-blur-xl">
              <CardContent className="pt-5 space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4" />
                  <a href="#" className="hover:underline">
                    View Source on GitHub
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Cloud className="w-4 h-4" />
                  <span>Deployed on Render (containerized)</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Results & Viz */}
          <div className="lg:col-span-2 space-y-6">
            <PipelineView />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Prediction Card */}
              <Card className="h-full border-primary/30 bg-gradient-to-br from-primary/5 via-background to-sky-50/40 dark:from-primary/10 dark:via-slate-900 dark:to-slate-900/80 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                  <BarChart3 className="w-24 h-24 text-primary" />
                </div>
                <CardHeader>
                  <CardTitle>Prediction Result</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center min-h-[220px]">
                  <AnimatePresence mode="wait">
                    {result ? (
                      <motion.div
                        key="result"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="text-center space-y-4"
                      >
                        {/* Large square image */}
                        <div className="inline-flex items-center justify-center w-80 h-80 rounded-lg bg-primary/10 border border-primary/80 mb-3 shadow-md shadow-primary/40 overflow-hidden">
                          {flowerImage ? (
                            <img
                              src={flowerImage}
                              alt={`Iris ${result.predictedClass}`}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-8xl">🌸</span>
                          )}
                        </div>

                        <div>
                          <h3 className="text-3xl font-bold text-primary">
                            Iris {result.predictedClass}
                          </h3>
                          <p className="text-muted-foreground font-mono mt-1 text-sm">
                            Confidence: {(result.confidence * 100).toFixed(1)}%
                          </p>
                        </div>
                        <div className="flex gap-2 justify-center mt-3 text-[11px]">
                          <Badge variant="secondary">
                            class_id:{" "}
                            {result.predictedClass === "Setosa"
                              ? 0
                              : result.predictedClass === "Versicolor"
                              ? 1
                              : 2}
                          </Badge>
                          <Badge variant="outline">latency: 45ms</Badge>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center text-muted-foreground space-y-1"
                      >
                        <p className="text-sm font-medium">
                          No prediction yet.
                        </p>
                        <p className="text-xs">
                          Adjust the sliders and click{" "}
                          <span className="font-semibold">Run Inference</span>.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>

              {/* Confidence Chart */}
              <Card className="h-full bg-background/80 backdrop-blur-xl border-border/70">
                <CardHeader>
                  <CardTitle className="text-sm flex items=center gap-2">
                    <BarChart3 className="w-4 h-4 text-primary" />
                    Class Probabilities
                  </CardTitle>
                </CardHeader>
                {/* Bigger chart area */}
                <CardContent className="h-[380px] w-full">
                  {result ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={chartData}
                        layout="vertical"
                        margin={{ left: 24, right: 8, top: 8, bottom: 8 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          horizontal={false}
                          stroke="hsl(var(--border))"
                        />
                        <XAxis type="number" hide />
                        <YAxis
                          dataKey="name"
                          type="category"
                          width={100}
                          tick={{ fontSize: 16, fontWeight: 600 }}
                        />
                        <Tooltip
                          cursor={{ fill: "transparent" }}
                          contentStyle={{
                            borderRadius: "8px",
                            border: "none",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                          }}
                        />
                        <Bar
                          dataKey="value"
                          radius={[0, 6, 6, 0]}
                          barSize={35}
                        >
                          {chartData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={
                                entry.name === result.predictedClass
                                  ? "hsl(var(--primary))"
                                  : "hsl(var(--muted-foreground) / 0.3)"
                              }
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-muted-foreground/60 text-xs text-center px-4">
                      Run an inference to visualize how the model distributes
                      probability across the three iris classes.
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Logs Terminal */}
            <Card className="bg-slate-950/95 text-slate-50 font-mono text-xs shadow-inner border border-slate-800/80">
              <CardHeader className="py-3 border-b border-slate-800/80">
                <CardTitle className="text-[11px] uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                  <Terminal className="w-3 h-3" />
                  System Logs
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 h-[160px] overflow-y-auto space-y-1">
                <div className="text-slate-500">
                  [{new Date().toLocaleTimeString()}] System initialized.
                </div>
                <div className="text-slate-500">
                  [{new Date().toLocaleTimeString()}] Model loaded:
                  iris_rf_pipeline.joblib
                </div>
                {result && (
                  <>
                    <div className="text-sky-400">
                      [{new Date().toLocaleTimeString()}] POST /predict - 200 OK
                    </div>
                    <div className="text-slate-400 pl-4">
                      Payload:{" "}
                      {JSON.stringify({
                        instances: [
                          [
                            form.getValues().sepalLength,
                            form.getValues().sepalWidth,
                            form.getValues().petalLength,
                            form.getValues().petalWidth,
                          ],
                        ],
                      })}
                    </div>
                    <div className="text-emerald-400 pl-4">
                      Result: {result.predictedClass} (
                      {(result.confidence * 100).toFixed(1)}%)
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
