import { ProjectShowcase, type ProjectShowcaseProps } from '@components/ProjectShowcase';
import GenericLandingWireframe from '@components/wireframes/GenericLandingWireframe';
import MedicalRecordWireframe from '@components/wireframes/MedicalRecordWireframe';

const FEATURED_PROJECTS: ProjectShowcaseProps[] = [
  {
    title: 'Historial',
    caption: 'historial-plus',
    description:
      'Sistema web para la gestión de historiales médicos, diseñado para permitir a los pacientes\nacceder a sus registros clínicos, incluyendo imágenes y documentos médicos.',
    href: '/projects/historial',
    site: {
      title: 'Live Demo',
      description: 'Puedes probar el sistema en vivo y ver cómo funciona.',
      url: 'record-plus-front.vercel.app',
      preview: <MedicalRecordWireframe />,
    },
    github: {
      tabTitle: 'luislh-dev/HistorialPlus',
      repository: 'HistorialPlus',
      description:
        'Sistema web para la gestión de historiales médicos, diseñado para permitir a los pacientes acceder a sus registros clínicos, incluyendo imágenes y documentos médicos.',
    },
  },
  {
    title: 'Todo App',
    caption: 'todo-app',
    description:
      'Aplicación web para la gestión de tareas, diseñada para permitir a los usuarios crear, editar y eliminar tareas.',
    href: '/projects/todo-app',
    site: {
      title: 'Landing Page',
      description: 'Puedes ver la landing page del proyecto.',
      url: 'todoapp.luislh.dev',
      preview: <GenericLandingWireframe name="TodoApp" />,
    },
    github: {
      tabTitle: 'luislh-dev/todo-app',
      repository: 'Todo-App',
      description:
        'Aplicación web para la gestión de tareas, diseñada para permitir a los usuarios crear, editar y eliminar tareas.',
    },
  },
];

function ProjectsContents() {
  return (
    <>
      {FEATURED_PROJECTS.map((project) => (
        <ProjectShowcase key={project.href} {...project} />
      ))}
    </>
  );
}

export default ProjectsContents;
