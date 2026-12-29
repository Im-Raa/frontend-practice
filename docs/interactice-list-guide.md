# Actividad: Lista Interactiva con Estado, Eventos y Formularios

## Objetivo

- Lista de tareas interactiva en React para practicar el manejo de estado, la captura y validacion de eventos en formularios y el renderizado dinamico de elementos, aplicando ademas una arquitectura modular "Feature-based" y separacion de responsabilidades.

## Pasos que seguí

- Migre el codigo a una arquitectura orientada a funcionalidades "Feature-based", moviendo los datos estaticos a src/data/, los estilos a src/styles/ y renombrando TarjetaPresentacion a ProfileCard dentro de src/components/common/ para mantener uniformidad.

2. Extraccion de la logica (useTasks.js):
   - Cree un custom hook dentro de src/features/tasks/hooks/ para aislar el estado del arreglo de tareas (tasks) y las operaciones para agregar, marcar como completada y eliminar elementos.

3. Creacion de componentes de la feature:
   - TaskForm.jsx: Formulario controlado con su propio estado para el texto del input, validacion de espacios vacios con .trim() y limpieza automatica al enviar.
   - TaskItem.jsx: Componente individual para mostrar cada tarea con tachado condicional y boton de eliminacion.
   - TaskList.jsx: Contenedor principal que conecta el hook useTasks con el formulario y renderiza la lista o un mensaje cuando no hay tareas pendientes.

4. Encapsulamiento (index.js):
   - Configure un barrel file en src/features/tasks/index.js para exportar unicamente TaskList hacia App.jsx.

## Cómo funciona mi solución

- La aplicacion divide la interfaz de la logica de negocio. El archivo App.jsx funciona como contenedor general y renderiza TaskList sin preocuparse por como funcionan las tareas por dentro.
- Dentro de la carpeta tasks, el custom hook useTasks guarda la lista de tareas en memoria utilizando useState.
- En TaskForm y presiona "Agregar", se evita la recarga de la pagina con event.preventDefault(), se valida que el texto no este vacio y se genera un objeto tarea con un identificador unico usando crypto.randomUUID().
- TaskList recorre el arreglo con .map() y dibuja cada TaskItem, permitiendo tachar tareas al hacer clic sobre el texto o quitarlas de la lista con .filter().

## Herramientas utilizadas

- Node.js: 16.14.2
- pnpm: 8.15.9
- React: 18.3.1
- Vite: 4.5.13
- Editor de codigo: VSCode
- Navegador: Safari

## Dificultades y soluciones

- Problema: Evitar que el usuario agregara tareas en blanco o con puros espacios.
- Solucion: Implemente text.trim() tanto para deshabilitar el boton de envio como para validar antes de ejecutar onAddTask.

## Aprendizajes

- Comprendi la ventaja de extraer la logica a un custom hook (useTasks) para mantener los componentes enfocados unicamente en la interfaz (Principio de Responsabilidad unica).
