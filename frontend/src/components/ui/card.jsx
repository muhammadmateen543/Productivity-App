export function Card({ children }) {
  return (
    <div className="bg-card shadow-card rounded-2xl p-4">{children}</div>
  );
}

export function CardContent({ children }) {
  return <div>{children}</div>;
}
