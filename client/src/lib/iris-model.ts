export type IrisClass = 'Setosa' | 'Versicolor' | 'Virginica';

export interface PredictionResult {
  predictedClass: IrisClass;
  confidence: number;
  probabilities: { [key in IrisClass]: number };
}

export function predictIris(
  sepalLength: number,
  sepalWidth: number,
  petalLength: number,
  petalWidth: number
): PredictionResult {
  // Simplified logic approximating a Random Forest on Iris
  let predictedClass: IrisClass;
  let baseProbs: [number, number, number]; // Setosa, Versicolor, Virginica

  // Decision boundaries (approximate)
  if (petalWidth < 0.8) {
    predictedClass = 'Setosa';
    baseProbs = [0.98, 0.02, 0.0];
  } else if (petalWidth < 1.75) {
    predictedClass = 'Versicolor';
    if (petalLength > 4.9 && petalWidth > 1.6) {
       // Overlap region
       baseProbs = [0.0, 0.60, 0.40];
    } else {
       baseProbs = [0.0, 0.95, 0.05];
    }
  } else {
    predictedClass = 'Virginica';
    baseProbs = [0.0, 0.05, 0.95];
  }

  // Add realistic noise to probabilities
  const noise = () => (Math.random() - 0.5) * 0.05;
  const probs = baseProbs.map(p => Math.max(0.01, Math.min(0.99, p + noise())));
  const sum = probs.reduce((a, b) => a + b, 0);
  const normalized = probs.map(p => p / sum);

  // Re-determine class based on noise if it was close call
  const maxProbIndex = normalized.indexOf(Math.max(...normalized));
  const classes: IrisClass[] = ['Setosa', 'Versicolor', 'Virginica'];
  predictedClass = classes[maxProbIndex];

  return {
    predictedClass,
    confidence: normalized[maxProbIndex],
    probabilities: {
      'Setosa': normalized[0],
      'Versicolor': normalized[1],
      'Virginica': normalized[2]
    }
  };
}
