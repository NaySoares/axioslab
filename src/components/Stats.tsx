import { Reveal } from "./Reveal";

const stats = [
  {
    value: "+2 milhões",
    label: "de agendamentos por mês na rede de saúde atendida na Touch Health",
  },
  {
    value: "~4.200",
    label: "máquinas catalogadas no mapeamento do parque digital da UFPA",
  },
  {
    value: "-95%",
    label: "no tempo médio de deploy: de 35 minutos para 1 minuto e meio",
  },
  {
    value: "Centenas de milhões",
    label: "de exames por ano processados pelos sistemas integrados",
  },
];

export function Stats() {
  return (
    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Reveal key={stat.label} delay={index * 0.08} className="h-full">
          <div className="h-full rounded-xl border border-[#2a2a2a]/80 bg-elevated/95 p-5">
            <dt className="order-2 mt-2 block text-sm leading-relaxed text-textSecondary">
              {stat.label}
            </dt>
            <dd className="order-1 font-display text-3xl font-bold text-textPrimary">
              {stat.value}
            </dd>
          </div>
        </Reveal>
      ))}
    </dl>
  );
}
