-- 1. Creación de la Base de Datos
CREATE DATABASE DBSerpientes_vc;

-- 2. Selección de la Base de Datos para usarla
USE DBSerpientes_vc;

---
-- 3. Creación de la Tabla 1: Familias (Nivel superior)
CREATE TABLE tdFamilias_vc (
    idFamilia_vc INT PRIMARY KEY,
    nombreFamilia_vc VARCHAR(100) NOT NULL,
    caracteristicaPrincipal_vc VARCHAR(255),
    esVenenosaFamilia_vc BOOLEAN
);

---
-- 4. Creación de la Tabla 2: Géneros (Relacionada con Familias)
CREATE TABLE tdGeneros_vc (
    idGenero_vc INT PRIMARY KEY,
    nombreGenero_vc VARCHAR(100) NOT NULL,
    distribucionGeografica_vc VARCHAR(200),
    idFamilia_vc INT NOT NULL,
    FOREIGN KEY (idFamilia_vc) REFERENCES tdFamilias_vc(idFamilia_vc)
);

---
-- 5. Creación de la Tabla 3: Especies (Relacionada con Géneros)
CREATE TABLE tdEspecies_vc (
    idEspecie_vc INT PRIMARY KEY,
    nombreCientifico_vc VARCHAR(150) NOT NULL UNIQUE,
    nombreComun_vc VARCHAR(100),
    idGenero_vc INT NOT NULL, 
    FOREIGN KEY (idGenero_vc) REFERENCES tdGeneros_vc(idGenero_vc)
);

---
-- 6. Creación de la Tabla 4: Avistamientos (Relacionada con Especies)
CREATE TABLE tdAvistamientos_vc (
    idAvistamiento_vc INT PRIMARY KEY,
    fechaAvistamiento_vc DATE,
    ubicacionAvistamiento_vc VARCHAR(255),
    idEspecie_vc INT NOT NULL,
    FOREIGN KEY (idEspecie_vc) REFERENCES tdEspecies_vc(idEspecie_vc)
);

--REGISTROS
INSERT INTO tdEspecies_vc (idEspecie_vc, nombreCientifico_vc, nombreComun_vc, idGenero_vc) 
VALUES
(1, 'Canis lupus familiaris', 'Perro', 1),
(2, 'Canis lupus', 'Lobo gris', 1),
(3, 'Canis latrans', 'Coyote', 1),
(4, 'Felis catus', 'Gato doméstico', 2),
(5, 'Felis silvestris', 'Gato montés', 2),
(6, 'Panthera leo', 'León', 3),
(7, 'Panthera tigris', 'Tigre', 3),
(8, 'Homo sapiens', 'Humano', 4);
