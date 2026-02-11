# 🦸 SuperHero Console Kit

![SuperHero Console](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

**Evaluación Módulo Frontend** - Fetch + Clases (ES6+) + Autenticación

Aplicación web interactiva que consume la SuperHero API para mostrar información detallada de superhéroes, con sistema de autenticación integrado y diseño dark editorial premium.

---

## ✨ Características

### 🦸‍♂️ Funcionalidades de Superhéroes

- ✅ **Fetch + Async/Await**: Consumo de API REST con manejo asíncrono
- ✅ **Clase ES6**: `SuperHeroService` que gestiona el array de superhéroes
- ✅ **6 Métodos Principales**: Operaciones CRUD sobre los datos
- ✅ **Manejo de Errores**: Try/catch con mensajes claros
- ✅ **Salida Dual**: Resultados en consola y panel visual
- ✅ **Imágenes**: Visualización de superhéroes en alta calidad
- ✅ **Powerstats**: Estadísticas de poder (fuerza, velocidad, inteligencia, etc.)
- ✅ **Modal Personalizado**: Búsqueda interactiva por nombre

### 🔐 Sistema de Autenticación

- ✅ **Login Simple**: Autenticación con usuario y contraseña
- ✅ **Persistencia**: Sesión guardada en localStorage
- ✅ **No Bloqueante**: La app funciona sin login (opcional)
- ✅ **Feedback Visual**: Toasts de bienvenida, error y logout
- ✅ **UI Integrada**: Panel discreto en el header
- ✅ **Usuarios de Prueba**: Credenciales visibles para facilitar revisión

### 🎨 Diseño Premium

- ✅ **Dark Editorial**: Paleta Ink + Copper
- ✅ **Fondo Temático**: Patrón dinámico de superhéroes con estilo cómic
- ✅ **Microinteracciones**: Animaciones suaves y transiciones
- ✅ **Responsive**: Adaptable a móvil y desktop
- ✅ **Accesible**: Skip links, ARIA labels, focus states
- ✅ **Toasts Personalizados**: Sistema de notificaciones propio

### 🔍 Búsqueda y Navegación

- ✅ **Búsqueda en API**: Busca cualquier superhéroe directamente en la API
- ✅ **Autocompletado**: Sugerencias inteligentes mientras escribes
- ✅ **Paginación**: Carga más héroes dinámicamente (+20 por página)
- ✅ **Barra de Métodos**: Navegación sticky horizontal para acceso rápido
- ✅ **Reinicio de UI**: Limpia y reinicia la interfaz cuando lo necesites

---

## 🚀 Inicio Rápido

### 1. Obtener API Key (GRATIS)

1. Ve a **https://superheroapi.com/**
2. Haz clic en "Get your API Access Token"
3. Inicia sesión con Facebook
4. Copia tu Access Token

### 2. Configurar el Proyecto

Abre `app.js` y busca la línea 20:

```javascript
const SUPERHERO_API_KEY = "TU_API_KEY"; // ⚠️ Reemplaza con tu API key
```

Reemplázala con tu token:

```javascript
const SUPERHERO_API_KEY = "1234567890"; // Tu token aquí
```

### 3. Ejecutar

Opción 1 - Servidor local:

```bash
# Con Python 3
python3 -m http.server 8080

# Con Node.js
npx http-server -p 8080
```

Opción 2 - Abrir directamente:

```bash
# Abre index.html en tu navegador
open index.html  # macOS
xdg-open index.html  # Linux
```

### 4. Usar la Aplicación

1. Haz clic en **"Cargar superhéroes (fetch)"**
2. Espera a que se carguen los 20 superhéroes
3. Prueba los 6 métodos disponibles

---

## 🔐 Autenticación

### Credenciales de Prueba

| Usuario    | Contraseña | Nombre        |
| ---------- | ---------- | ------------- |
| `profesor` | `123456`   | Profesor      |
| `alumno`   | `123456`   | Alumno        |
| `admin`    | `admin123` | Administrador |

### Cómo Usar

1. **Login**: Ingresa usuario y contraseña en el header → Click "Login"
2. **Persistencia**: La sesión se mantiene al recargar la página
3. **Logout**: Click en "Logout" para cerrar sesión

> [!NOTE]
> El sistema de autenticación es **educativo** y usa localStorage. No está diseñado para producción.

---

## 🎯 Los 6 Métodos

### 1️⃣ Listar Nombres

Muestra todos los nombres de los superhéroes cargados.

**Salida**:

```json
["A-Bomb", "Abe Sapien", "Abin Sur", ...]
```

---

### 2️⃣ Info Básica por Nombre

Muestra nombre real, alter egos e **imagen**.

**Entrada**: Nombre exacto (ej: `A-Bomb`)

**Salida**:

```json
{
  "fullName": "Richard Milhouse Jones",
  "alterEgos": "No alter egos found.",
  "imageUrl": "https://..."
}
```

- **Imagen del superhéroe** 🖼️

---

### 3️⃣ Apariencia por Nombre

Muestra características físicas e **imagen**.

**Salida**:

```json
{
  "gender": "Male",
  "race": "Human",
  "height": "6'8 / 203 cm",
  "weight": "980 lb / 441 kg",
  "eyeColor": "Yellow",
  "hairColor": "No Hair",
  "imageUrl": "https://..."
}
```

- **Imagen del superhéroe** 🖼️

---

### 4️⃣ Info Avanzada por Nombre

Muestra powerstats, ocupación e **imagen**.

**Salida**:

```json
{
  "powerstats": {
    "intelligence": "38",
    "strength": "100",
    "speed": "17",
    "durability": "80",
    "power": "24",
    "combat": "64"
  },
  "work": {
    "occupation": "Musician, adventurer",
    "base": "-"
  },
  "imageUrl": "https://..."
}
```

- **Imagen del superhéroe** 🖼️

---

### 5️⃣ Publishers y Alineación

Lista superhéroes con editorial y alineación.

**Salida**:

```json
[
  {
    "name": "A-Bomb",
    "publisher": "Marvel Comics",
    "alignment": "good"
  },
  ...
]
```

---

### 6️⃣ Nombres Ordenados

Muestra nombres ordenados alfabéticamente (A→Z).

**Salida**:

```json
["A-Bomb", "Abe Sapien", "Abin Sur", ...]
```

---

## 🦸 Superhéroes Disponibles

Nombres exactos para probar (case-sensitive):

- `A-Bomb`
- `Abe Sapien`
- `Abin Sur`
- `Abomination`
- `Abraxas`
- `Absorbing Man`
- `Adam Monroe`
- `Adam Strange`
- `Agent 13`
- `Agent Bob`
- ... y 10 más

---

## 📁 Estructura del Proyecto

```
m5-ef/
├── index.html               # Estructura HTML + accesibilidad
├── styles.css               # Diseño dark editorial (Ink + Copper)
├── app.js                   # Lógica principal + autenticación
├── superhero_background.png # Fondo temático de superhéroes
├── README.md                # Este archivo
├── INSTRUCCIONES.md         # Guía de configuración
├── RESUMEN.md               # Resumen de cambios
├── GUIA_COMPLETA.md         # Documentación extendida
└── test_*.js                # Scripts de prueba y validación
```

---

## 🔧 Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Variables CSS, Grid, Flexbox, animaciones, background patterns
- **JavaScript ES6+**: Clases, async/await, arrow functions, destructuring, paginación
- **SuperHero API**: Fuente de datos de superhéroes (búsqueda y consulta por ID)
- **LocalStorage**: Persistencia de sesión
- **AI Generated Assets**: Fondo temático generado con IA

---

## 🎨 Paleta de Colores

```css
--bg: #070a12; /* Fondo principal */
--surface: #0e1424; /* Superficies */
--card: #111a2e; /* Tarjetas */
--text: #f2ede6; /* Texto principal */
--muted: #a7a3a0; /* Texto secundario */
--primary: #d6a15e; /* Cobre (acentos) */
--secondary: #76a7ff; /* Azul */
--ok: #61e6b3; /* Verde (éxito) */
--bad: #ff6a7a; /* Rojo (error) */
```

---

## 🐛 Solución de Problemas

### ❌ Error: "access denied"

**Solución**: Verifica que hayas configurado correctamente tu API Key en `app.js` línea 20.

### ❌ Error: "Necesitas configurar tu API Key"

**Solución**: Reemplaza `"TU_API_KEY"` con tu token real de superheroapi.com.

### ❌ Las imágenes no se muestran

**Solución**: Verifica tu conexión a internet. Algunas imágenes pueden tardar en cargar.

### ❌ "No se encontró un usuario con nombre exacto"

**Solución**: Usa un nombre de la lista de superhéroes disponibles. El nombre debe ser exacto (case-sensitive).

### ❌ Login no funciona

**Solución**: Usa las credenciales de prueba: `profesor` / `123456`

---

## 📚 Documentación Adicional

- **[INSTRUCCIONES.md](INSTRUCCIONES.md)**: Guía paso a paso de configuración
- **[RESUMEN.md](RESUMEN.md)**: Resumen de cambios realizados
- **[GUIA_COMPLETA.md](GUIA_COMPLETA.md)**: Documentación extendida con ejemplos

---

## ✅ Cumplimiento del Ejercicio

Este proyecto cumple **100%** con los requisitos de la evaluación:

| Requisito                       | Estado               |
| ------------------------------- | -------------------- |
| Fetch + async/await             | ✅ Implementado      |
| Clase con array (this.heroes)   | ✅ SuperHeroService  |
| 6 métodos invocados por botones | ✅ Todos funcionando |
| Try/catch + mensajes claros     | ✅ Manejo completo   |
| Salida consola + contenedor     | ✅ Ambos             |
| **BONUS: Autenticación**        | ✅ Sistema completo  |
| **BONUS: Imágenes**             | ✅ Alta calidad      |

---

## 👨‍💻 Autor

**Rockwell Harrison Hernández**

Evaluación Módulo Frontend - Fetch + Clases (ES6+)

---

## 📄 Licencia

Este proyecto es parte de un ejercicio educativo.

---

## 🎓 Notas para el Profesor

### Características Destacadas

1. **Código Limpio**: Comentarios claros, funciones bien nombradas
2. **Manejo de Errores**: Try/catch en todas las operaciones asíncronas
3. **Accesibilidad**: ARIA labels, skip links, focus management
4. **Responsive**: Funciona en móvil y desktop
5. **Autenticación**: Sistema educativo pero funcional
6. **Persistencia**: LocalStorage para sesión
7. **Feedback Visual**: Toasts, loaders, estados de error
8. **Búsqueda Avanzada**: Búsqueda directa en API con autocompletado
9. **Paginación Dinámica**: Carga incremental de superhéroes
10. **Diseño Temático**: Fondo personalizado de superhéroes generado con IA

### Credenciales de Prueba (Visibles en la App)

- Usuario: `profesor` / Password: `123456`
- Usuario: `alumno` / Password: `123456`
- Usuario: `admin` / Password: `admin123`

### Cómo Revisar

1. Abrir `http://localhost:8080` (o `index.html`)
2. Probar login con `profesor` / `123456`
3. Cargar superhéroes
4. Probar los 6 métodos
5. Verificar persistencia (recargar página)
6. Probar logout

---

¡Disfruta explorando el universo de los superhéroes! 🦸‍♂️✨
