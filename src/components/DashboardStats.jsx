import { ListTodo, CheckCircle2, Clock, Star } from "lucide-react";
import StatCard from "./StatCard";

export default function DashboardStats({ counts }) {
  const stats = [
    {
      id: "total",
      title: "Total Tasks",
      value: counts.total,
      subtitle: "All workspace items",
      icon: ListTodo,
      colorClass: "bg-indigo-50 text-indigo-600",
    },
    {
      id: "completed",
      title: "Completed Tasks",
      value: counts.completed,
      subtitle: "Finished on track",
      icon: CheckCircle2,
      colorClass: "bg-emerald-50 text-emerald-600",
    },
    {
      id: "pending",
      title: "Pending Tasks",
      value: counts.pending,
      subtitle: "Remaining to do",
      icon: Clock,
      colorClass: "bg-amber-50 text-amber-600",
    },
    {
      id: "important",
      title: "Important Tasks",
      value: counts.important,
      subtitle: "Starred priority",
      icon: Star,
      colorClass: "bg-rose-50 text-rose-600",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard
          key={stat.id}
          title={stat.title}
          value={stat.value}
          subtitle={stat.subtitle}
          icon={stat.icon}
          colorClass={stat.colorClass}
        />
      ))}
    </section>
  );
}