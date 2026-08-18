# 🎓 resUNViMe - Sistema de Resúmenes, Apuntes y Foro Estudiantil UNViMe

Plataforma universitaria web para la **Universidad Nacional de Villa Mercedes (UNViMe)** orientada al intercambio colaborativo de resúmenes, parciales, guías prácticas y debates estudiantiles por carrera y escuela.

---

## 🏛️ Estructura del Proyecto

El repositorio contiene la solución completa dividida en 3 módulos principales:

```text
SistemaResumenesForoUnvime/
├── api-hub/              # Backend API REST en Spring Boot 3 + JDBC + Oracle DB
├── frontend-resunvime/   # Frontend SPA/SSR en Next.js 16 + React 19 + Tailwind CSS
└── database/             # Scripts SQL maestros y esquemas para Oracle Database
```

---

## 🚀 Tecnologías Utilizadas

- **Frontend**: Next.js 16 (App Router + Turbopack), React 19, TypeScript, Tailwind CSS, Lucide Icons.
- **Backend**: Java 17+, Spring Boot 3.4, Spring JDBC Template, HikariCP.
- **Base de Datos**: Oracle Database (19c / 21c / Express Edition XE).
- **Almacenamiento**: Sistema de archivos local para PDFs y documentos de apuntes.

---

## 🗄️ Configuración de la Base de Datos (Oracle DB)

1. Abre tu cliente SQL favorito (**SQL Developer**, **DBeaver** o **SQL\*Plus**) conectado a tu instancia de Oracle.
2. Ejecuta el archivo maestro:
   ```sql
   @database/MASTER_DATABASE_UNVIME.sql
   ```
3. El script creará automáticamente:
   - Tablas relacionales con restricciones y borrado en cascada: `ESCUELAS`, `CARRERAS`, `USUARIOS`, `MATERIAS`, `APUNTES`, `TEMAS_FORO`, `COMENTARIOS_FORO`, `VOTOS_TEMAS`, `VOTOS_COMENTARIOS`, `VOTOS_APUNTES`.
   - Catálogo oficial cargado: **5 Escuelas**, **18 Carreras** y todos sus **planes de materias**.

---

## ⚙️ Puesta en Marcha

### 1. Iniciar el Backend (Spring Boot API)

Asegúrate de que la conexión a Oracle en `api-hub/src/main/resources/application.properties` apunte a tu usuario y contraseña:

```bash
cd api-hub
./mvnw spring-boot:run
```
*El servidor iniciará en `http://localhost:8080`.*

### 2. Iniciar el Frontend (Next.js)

```bash
cd frontend-resunvime
npm install
npm run dev
```
*La aplicación web estará disponible en `http://localhost:3000`.*

---

## ✨ Características Principales

- 🔐 **Autenticación y Registro**: Registro con selección dinámica de Escuela y Carrera, validación de correo único y contraseñas.
- 📚 **Biblioteca de Apuntes**: Búsqueda por carrera, año de cursada, materia y tipo de documento (Resumen, Examen, Guía, Práctico) con visualizador integrado.
- 💬 **Foro Estudiantil en Vivo**: Creación de debates, hilos por materia, respuestas en tiempo real y edición inline.
- ❤️ **Sistema de Likes Multidispositivo**: Votación persistida en base de datos Oracle por usuario.
- 🎓 **Planes de Estudio Interactivos**: Navegación visual por semestres (1° Cuatrimestre, 2° Cuatrimestre y Anuales) con filtrado instantáneo de resúmenes.

---

## 👥 Autor y Créditos
Desarrollado para la comunidad universitaria de la **Universidad Nacional de Villa Mercedes (UNViMe)**.
