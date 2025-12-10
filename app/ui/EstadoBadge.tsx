export default function EstadoBadge({ estado }: { estado: string }) {
  const styles: Record<string, string> = {
    Abierto: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
    Progreso: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
    Cerrado: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  };

  return (
    <span className={`px-2 py-1 text-xs rounded-md font-semibold ${styles[estado]}`}>
      {estado}
    </span>
  );
}
