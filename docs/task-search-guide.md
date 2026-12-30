# Actividad: [busqueda mientras escribe]

## Objetivo

Crear un nuevo componente para la bsuqueda de tareas

## Pasos que seguí

- Crear el nuevo componente que se va a renderizar dependiendo si hay tareas o no, donde se considera la palabra que se va escribiendo y los resultados del filtro de busqueda.
- Crear el useState para la busqueda, normalizar las palabras y hacaer una nueva lista con el filtro aplicado.
- Decidir cuando se renderiza el componente (si el length es mayor a 0 existe algo y se muestra y si no se muestra otra cosa).
- Renderizado condicional al hacer la busqueda pero no se encuentran resultados.

## Cómo funciona mi solución

Al no haber tareas registradas no se muestra la opcion de filtro una vez que se registre una tarea empieza a renderizar el filtro asi como una vez que se empieza a escribir palabras clave empieza a arrojar resultados de igual forma condicionando si hay o no coincidencias para mostrar

## Herramientas utilizadas

- Node.js: 16.14.2
- pnpm: 8.15.9
- React: 18.3.1
- Vite: 4.5.13
- Editor de código: VSCode
- Navegador: Safari

## Dificultades y soluciones

- La normalizacion del texto a buscar
  - Normalizar ambos textos antes de comparar usando .trim().toLowerCase().

## Aprendizajes

Seguir aprendiendo hooks, controlar los estados y acciones de formulario no con datos estaticos si no con datos que tienen tiempo de respuesta indefinido (await)
