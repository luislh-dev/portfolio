import { BriefcaseBussiness, Calendar, Clock } from '@components/Icons';
import { dataTools } from '@data/DataTools';
import type { ToolId } from '@types';
import { Fragment } from 'react';

interface TimeLineContentProps {
  /** Partes de la duración, por ejemplo ['1 año', '9 meses'] */
  duration: string[];
  workModel: string;
  employmentType: string;
  responsibilities: string[];
  tools: ToolId[];
}

export function TimeLineContent(props: Readonly<TimeLineContentProps>) {
  const { duration, workModel, employmentType, responsibilities, tools } = props;

  const usedTools = dataTools.filter((tool) => tools.includes(tool.id));

  const groupedTools = Object.groupBy(usedTools, ({ category }) => category);

  return (
    <div className="space-y-2 text-slate-700 dark:text-gray-300">
      {/* Separadores a la izquierda de la 2.ª y 3.ª columna (como divide-x en Tailwind v3) */}
      <div className="flex justify-around gap-4 rounded-t-3xl border-x-2 border-t-2 border-slate-200 p-4 dark:border-slate-700">
        <div className="flex w-1/3 flex-col items-center gap-1">
          <div className="button button--soft">
            <Clock />
          </div>
          <span className="text-xs font-semibold">DURACIÓN</span>
          {/* Cada unidad va sin cortes; si no cabe en el ancho, salta de línea entre "año" y "meses" */}
          <span className="text-balance text-center font-bold">
            {duration.map((part, index) => (
              <Fragment key={part}>
                {index > 0 && ' '}
                <span className="whitespace-nowrap">{part}</span>
              </Fragment>
            ))}
          </span>
        </div>
        <div className="flex w-1/3 flex-col items-center gap-1 border-l-2 border-slate-200 dark:border-slate-700">
          <div className="button button--soft">
            <Calendar />
          </div>
          <span className="text-xs font-semibold">EMPLEO</span>
          <span className="font-bold">{employmentType}</span>
        </div>
        <div className="flex w-1/3 flex-col items-center gap-1 border-l-2 border-slate-200 dark:border-slate-700">
          <div className="button button--soft">
            <BriefcaseBussiness />
          </div>
          <span className="text-xs font-semibold">MODALIDAD</span>
          <span className="font-bold">{workModel}</span>
        </div>
      </div>
      <div>
        <ul className="custom-list text-sm">
          {responsibilities.map((item, index) => (
            <li
              key={index.toString()}
              className={`relative bg-blue-600/8 p-2 text-slate-700 dark:text-gray-300 ${index === 0 ? 'rounded-t-lg' : ''} ${index === responsibilities.length - 1 ? 'rounded-b-3xl' : ''} `}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center">
        {Object.entries(groupedTools).map(([category, toolsInCategory], index, array) => (
          <div key={category} className="flex items-center">
            <div className="flex gap-2">
              {toolsInCategory?.map((tool) => (
                <div key={tool.id} className="rounded-lg bg-blue-600/8 p-2" title={tool.name}>
                  <tool.logo className="h-6 w-6" />
                </div>
              ))}
            </div>
            {/* Añadir separador visual entre grupos */}
            {index < array.length - 1 && (
              <div className="mx-2 h-6 w-px bg-gray-300 dark:bg-gray-600" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
