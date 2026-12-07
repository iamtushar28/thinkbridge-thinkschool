console.log("Hello, Tushar Suryawanshi!");

type Operator = "+" | "-" | "*" | "/";

function calculate(a: number, b: number, op: Operator): number {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      if (b === 0) {
        throw new Error("Cannot divide by zero");
      }
      return a / b;
  }
}

const examples: [number, Operator, number][] = [
  [10, "+", 5],
  [10, "-", 5],
  [10, "*", 5],
  [10, "/", 5],
  [10, "/", 0],
];

for (const [a, op, b] of examples) {
  try {
    console.log(`${a} ${op} ${b} = ${calculate(a, b, op)}`);
  } catch (err) {
    console.log(`${a} ${op} ${b} -> Error: ${(err as Error).message}`);
  }
}
