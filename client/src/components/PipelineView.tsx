import { motion } from "framer-motion";
import { GitBranch, Box, Server, Database, CheckCircle2, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PipelineView() {
  const steps = [
    { id: 1, label: "Train", icon: Database, color: "text-blue-500", bg: "bg-blue-500/10" },
    { id: 2, label: "Build", icon: Box, color: "text-orange-500", bg: "bg-orange-500/10" },
    { id: 3, label: "Registry", icon: Server, color: "text-purple-500", bg: "bg-purple-500/10" },
    { id: 4, label: "Deploy", icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10" },
  ];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-mono">
          <GitBranch className="w-5 h-5" />
          CI/CD Pipeline Status
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -z-10" />
          
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center gap-2 relative bg-card px-2 z-10">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.2 }}
                className={`w-12 h-12 rounded-full flex items-center justify-center border-2 border-muted ${step.bg}`}
              >
                <step.icon className={`w-6 h-6 ${step.color}`} />
              </motion.div>
              <span className="text-xs font-medium text-muted-foreground">{step.label}</span>
              
              {index < steps.length - 1 && (
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: index * 0.2 + 0.2, duration: 0.5 }}
                  className="absolute left-full top-6 h-0.5 bg-primary w-24 -z-20 hidden md:block" 
                  style={{ width: 'calc(100vw / 6)' }} // Rough approximation for connector
                />
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-3 bg-muted/50 rounded-md font-mono text-xs text-muted-foreground border border-border/50">
          <div className="flex justify-between">
            <span>Last Run: 2 mins ago</span>
            <span className="text-green-600 font-bold">SUCCESS</span>
          </div>
          <div className="mt-1">Commit: 8a2f4c (main)</div>
        </div>
      </CardContent>
    </Card>
  );
}
