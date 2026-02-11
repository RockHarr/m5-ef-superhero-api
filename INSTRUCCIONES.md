# 🦸 SuperHero Console Kit - Instrucciones

## 📋 Pasos para configurar

### 1. Obtener tu API Key de SuperHero API

1. Ve a: **https://superheroapi.com/**
2. Haz clic en "Get your API Access Token"
3. Inicia sesión con Facebook (es rápido y gratis)
4. Copia tu Access Token

### 2. Configurar el proyecto

Abre el archivo `app.js` y busca la línea 20:

```javascript
const SUPERHERO_API_KEY = "TU_API_KEY"; // ⚠️ Reemplaza con tu API key
```

Reemplaza `"TU_API_KEY"` con tu token real. Por ejemplo:

```javascript
const SUPERHERO_API_KEY = "10159033508604640"; // Tu token aquí
```

### 3. Probar la aplicación

1. Abre `index.html` en tu navegador
2. **(Opcional)** Inicia sesión con las credenciales de prueba
3. Haz clic en "Cargar superhéroes (fetch)"
4. ¡Listo! Ahora puedes usar todos los métodos

---

## 🔐 Sistema de Autenticación

### Credenciales de Prueba

El sistema incluye usuarios de prueba para facilitar la revisión:

| Usuario    | Contraseña | Nombre        |
| ---------- | ---------- | ------------- |
| `profesor` | `123456`   | Profesor      |
| `alumno`   | `123456`   | Alumno        |
| `admin`    | `admin123` | Administrador |

### Cómo Usar

1. **Login**: Ingresa usuario y contraseña en el header → Click "Login"
2. **Persistencia**: La sesión se mantiene al recargar la página
3. **Logout**: Click en "Logout" para cerrar sesión

> **Nota**: El login es **opcional**. La aplicación funciona sin autenticación, pero muestra quién está usando el sistema.

---

## 🎯 Métodos disponibles

### 1) Listar nombres

Muestra todos los nombres de los superhéroes cargados.

### 2) Info básica por nombre

Muestra el nombre real, alter egos e **imagen** del superhéroe.

- Ejemplo: `A-Bomb`, `Abe Sapien`, `Batman`

### 3) Apariencia por nombre

Muestra género, raza, altura, peso, color de ojos/cabello e **imagen**.

### 4) Info avanzada por nombre

Muestra powerstats (inteligencia, fuerza, velocidad, etc.), ocupación e **imagen**.

### 5) Publishers y alineación

Lista todos los superhéroes con su editorial (Marvel/DC) y alineación (good/bad/neutral).

### 6) Nombres ordenados

Muestra los nombres ordenados alfabéticamente.

---

## ✨ Características nuevas

- ✅ **Imágenes de superhéroes** en los métodos 2, 3 y 4
- ✅ **Powerstats** (inteligencia, fuerza, velocidad, durabilidad, poder, combate)
- ✅ **Biografía completa** (nombre real, alias, editorial, alineación)
- ✅ **Apariencia física** (altura, peso, color de ojos/cabello, raza)
- ✅ **Modal personalizado** para buscar por nombre
- ✅ **Diseño dark editorial** con efectos visuales
- ✅ **Sistema de autenticación** con persistencia

---

## 🐛 Solución de problemas

### Error: "access denied"

- Verifica que hayas configurado correctamente tu API Key
- Asegúrate de que el token esté entre comillas

### No se cargan los superhéroes

- Revisa la consola del navegador (F12) para ver errores
- Verifica tu conexión a internet
- Asegúrate de que tu API Key sea válida

### Las imágenes no se muestran

- Algunas imágenes pueden tardar en cargar
- Verifica que el método devuelva el campo `imageUrl`

### Login no funciona

- Usa las credenciales de prueba: `profesor` / `123456`
- Verifica que los campos no estén vacíos
- Revisa la consola para ver errores

---

## 📚 Recursos

- **SuperHero API Docs**: https://superheroapi.com/index.html
- **Código fuente**: Revisa `app.js` para ver la implementación
- **README completo**: Lee `README.md` para documentación extendida

¡Disfruta explorando el universo de los superhéroes! 🦸‍♂️✨
