export default function PrioridadBadge({ prioridad }: { prioridad: string }) {
  const styles: Record<string, string> = {
    Alta: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    Media: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    Baja: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[prioridad]}`}>
      {prioridad}
    </span>
  );
}
