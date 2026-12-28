// Árbol Genealógico de 19 Generaciones — Familia Lecourtois Palencia / Palencia Agea
// Motor de trazado SVG editorial con diseño de pedigrí descendente (01 a 19)

(function () {
  const BRANCH_STYLES = {
    root:     { fill: "#1F4E3D", stroke: "#173C2E", text: "#FAF7F0", sub: "#CBE0D7", label: "Generación actual / Figuras clave" },
    featured: { fill: "#1F4E3D", stroke: "#173C2E", text: "#FAF7F0", sub: "#CBE0D7", label: "Figuras históricas destacadas" },
    paterna:  { fill: "#EADBC6", stroke: "#CBB597", text: "#2A231C", sub: "#695C4C", label: "Rama Lecourtois · Islas" },
    hidalgo:  { fill: "#D9E6D6", stroke: "#B2C8AE", text: "#202A20", sub: "#536453", label: "Rama Hidalgo de la Mancha" },
    palencia: { fill: "#D9E4EC", stroke: "#AFC3D4", text: "#1E2832", sub: "#4E6070", label: "Rama Palencia (Colima → CDMX)" },
    agea:     { fill: "#EED6CF", stroke: "#D1AEA4", text: "#2E201D", sub: "#6E524B", label: "Rama Agea · Basset (Italia → CDMX)" },
    cadena:   { fill: "#DCE3E9", stroke: "#B2C1CE", text: "#1E262E", sub: "#52606D", label: "Rama Hermosa · Velázquez de la Cadena · Maluenda" },
    fuentes:  { fill: "#ECE2D3", stroke: "#CCC0AC", text: "#2A241D", sub: "#665C4E", label: "Rama Fuentes · Peñarroja · Santoyo" }
  };

  // Orden exacto izquierda -> derecha por generación para cero cruces de líneas
  const TREE_NODES = [
    // G01 (1)
    { id: "g01_root", gen: 1, name: "Familia Lecourtois Palencia", years: "2026", place: "México", branch: "root", status: "family",
      parents: ["g02_adrian", "g02_heidy"],
      bio: "Decimonovena generación documentada que reúne la línea paterna Lecourtois Islas con la rama materna Palencia Hidalgo y sus diecinueve generaciones históricas entre México, Italia y España." },

    // G02 (2)
    { id: "g02_adrian", gen: 2, name: "Adrián Lecourtois Islas", years: "Siglo XX–XXI", place: "México", branch: "paterna", status: "family",
      parents: ["g03_augusto", "g03_elena"],
      bio: "Hijo de Augusto Lecourtois y Elena Islas. Porta el apellido Lecourtois, de origen francés con presencia documentada en México." },
    { id: "g02_heidy", gen: 2, name: "Heidy Lucía Palencia Hidalgo", years: "Siglo XX–XXI", place: "México", branch: "hidalgo", status: "family",
      parents: ["g03_juan_ignacio", "g03_blanca"],
      bio: "Hija de Juan Ignacio Palencia Agea y Blanca Hidalgo de la Mancha, ambos nacidos en el Distrito Federal." },

    // G03 (4)
    { id: "g03_augusto", gen: 3, name: "Augusto Lecourtois", years: "Siglo XX", place: "México (apellido francés)", branch: "paterna", status: "open",
      parents: [],
      bio: "Abuelo paterno. Rama abierta a investigación documental en Registro Civil (Veracruz, San Luis Potosí, CDMX) y Geneanet." },
    { id: "g03_elena", gen: 3, name: "Elena Islas", years: "Siglo XX", place: "México", branch: "paterna", status: "open",
      parents: [],
      bio: "Abuela paterna. Rama abierta para documentar mediante acta civil de matrimonio y nacimiento." },
    { id: "g03_juan_ignacio", gen: 3, name: "Juan Ignacio Palencia Agea", years: "Siglo XX", place: "Distrito Federal", branch: "palencia", status: "bridge",
      parents: ["g04_ignacio", "g04_concepcion"], bridgeParents: true,
      bio: "Nacido en el Distrito Federal. La combinación Palencia Agea en Ciudad de México corresponde al matrimonio de Ignacio Francisco Palencia Guerrero y Concepción Agea Hermosa (1933); el acta civil de nacimiento confirmará formalmente este enlace." },
    { id: "g03_blanca", gen: 3, name: "Blanca Hidalgo de la Mancha", years: "Siglo XX", place: "Distrito Federal", branch: "hidalgo", status: "open",
      parents: [],
      bio: "Nacida en el Distrito Federal. Rama materna abierta a investigación documental en Registro Civil de la Ciudad de México." },

    // G04 (2)
    { id: "g04_ignacio", gen: 4, name: "Ignacio Francisco Palencia Guerrero", years: "1906–1984", place: "Ciudad de México", branch: "palencia", status: "verified",
      parents: ["g05_salvador", "g05_guadalupe"],
      bio: "Casado en 1933 en la Ciudad de México con Concepción Agea Hermosa. En índices públicos de FamilySearch figuran sus hijos Marta (1934–2015) y Salvador Palencia Agea (1937–1980)." },
    { id: "g04_concepcion", gen: 4, name: "Concepción Agea Hermosa", years: "1907–1990", place: "Ciudad de México", branch: "agea", status: "verified",
      parents: ["g05_ramon", "g05_cons_hermosa"],
      bio: "Nacida el 12 de junio de 1907 en la Ciudad de México. Hermana de Rosa Agea Hermosa (casada también con un Palencia en 1927)." },

    // G05 (4)
    { id: "g05_salvador", gen: 5, name: "José Salvador Palencia Llerena", years: "n. 1881", place: "Colima → CDMX", branch: "palencia", status: "verified",
      parents: ["g06_francisco_pal", "g06_ramona_llerena"],
      bio: "Nacido en 1881 dentro de la familia colimense Palencia Llerena que se estableció en el Distrito Federal." },
    { id: "g05_guadalupe", gen: 5, name: "María Guadalupe Guerrero Fernández", years: "c. 1880s", place: "Ciudad de México", branch: "palencia", status: "verified",
      parents: [],
      bio: "Esposa de José Salvador Palencia Llerena y madre de Ignacio Francisco Palencia Guerrero." },
    { id: "g05_ramon", gen: 5, name: "Ramón Agea Basset", years: "1867–1926", place: "Ciudad de México", branch: "agea", status: "verified",
      parents: ["g06_juan_antonio", "g06_rosa_basset"],
      bio: "Hijo del arquitecto Juan Agea y hermano del también arquitecto Juan Agea Basset (n. 1861). Casado en 1894 con María de la Concepción Hermosa Fuentes." },
    { id: "g05_cons_hermosa", gen: 5, name: "Concepción Hermosa Fuentes", years: "1868–1952", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: ["g06_fco_hermosa", "g06_magdalena"],
      bio: "María de la Concepción del Consuelo Hermosa Fuentes, hija del ingeniero Francisco de Paula Hermosa y Magdalena Fuentes Peñarroja." },

    // G06 (6)
    { id: "g06_francisco_pal", gen: 6, name: "Francisco Cristóbal Palencia Ochoa", years: "n. 1853", place: "Colima", branch: "palencia", status: "verified",
      parents: ["g07_jose_fco_pal", "g07_ramona_ochoa"],
      bio: "Primogénito entre catorce hermanos Palencia Ochoa en Colima. Casado el 17 de mayo de 1875 con Ramona Tranquilina Llerena Mosqueida." },
    { id: "g06_ramona_llerena", gen: 6, name: "Ramona Tranquilina Llerena Mosqueida", years: "c. 1852", place: "Colima", branch: "palencia", status: "verified",
      parents: [],
      bio: "Esposa de Francisco Cristóbal Palencia Ochoa; madre de siete hijos documentados." },
    { id: "g06_juan_antonio", gen: 6, name: "Arq. Juan Antonio Agea Guerrero de Cevallos", years: "n. 1827", place: "CDMX · Roma", branch: "featured", status: "verified",
      photo: "fotos_reales/16_hermanos_agea_cordero.jpg",
      parents: ["g07_juan_agea", "g07_bernardina"],
      bio: "Célebre arquitecto e ingeniero mexicano retratado junto a su hermano Ramón por Juan Cordero en 1847. Pensionado en Roma por la Academia de San Carlos (1846–1853), intervino en las escalinatas del Palacio Nacional, la Colegiata de Guadalupe y enseñó 33 años en San Carlos." },
    { id: "g06_rosa_basset", gen: 6, name: "Rosa Luisa Geltrude Basset Garnier", years: "c. 1829", place: "Italia → CDMX", branch: "agea", status: "verified",
      parents: ["g07_pedro_basset", "g07_cristina_garnier"],
      bio: "Hija de Pedro Basset y Cristina Garnier y nieta de Luigi Basset y Geltrude Pisoni. Esposa del arquitecto Juan Agea." },
    { id: "g06_fco_hermosa", gen: 6, name: "Ing. Francisco de Paula Hermosa Velázquez de la Cadena", years: "n. 1829", place: "Ciudad de México", branch: "featured", status: "verified",
      photo: "fotos_reales/22_palacio_mineria_fachada.jpg",
      parents: ["g07_agustin_hermosa", "g07_consuelo_vc"],
      bio: "Ingeniero de minas, metalurgista y escritor científico egresado del Colegio de Minería en 1849. Autor del célebre Manual de laboreo de minas y beneficio de metales (París y México, 1857)." },
    { id: "g06_magdalena", gen: 6, name: "Magdalena Fuentes Peñarroja", years: "n. 1847", place: "Ciudad de México", branch: "fuentes", status: "verified",
      parents: ["g07_manuel_fuentes", "g07_paz_penarroja"],
      bio: "Hija de Manuel Fuentes Altamirano y María de la Paz Peñarroja González. Casada en 1868 con Francisco de Paula Hermosa." },

    // G07 (10)
    { id: "g07_jose_fco_pal", gen: 7, name: "José Francisco Luciano Palencia Herrera", years: "n. 1826", place: "Tecomán, Colima", branch: "palencia", status: "verified",
      parents: ["g08_jose_ant_pal", "g08_trinidad"],
      bio: "Nacido el 13 de diciembre de 1826 en Santiago Tecomán, Colima. Casado el 14 de octubre de 1852 con María Ramona Victoria Ochoa Barreto; padres de catorce hijos." },
    { id: "g07_ramona_ochoa", gen: 7, name: "María Ramona Ochoa Barreto", years: "c. 1836", place: "Colima", branch: "palencia", status: "verified",
      parents: ["g08_antonio_ochoa", "g08_refugio"],
      bio: "Hija de Antonio Ochoa Gómez y Refugio Barreto en Colima." },
    { id: "g07_juan_agea", gen: 7, name: "Gral. Juan Agea Chávez", years: "†1869", place: "Ciudad de México", branch: "agea", status: "verified",
      parents: ["g08_jose_agea", "g08_juana_chavez"],
      bio: "General del Ejército Mexicano, fallecido en 1869 en la Ciudad de México. Padre de los arquitectos Juan y Ramón Agea." },
    { id: "g07_bernardina", gen: 7, name: "María Bernardina Guerrero de Cevallos", years: "c. 1800", place: "Ciudad de México", branch: "agea", status: "verified",
      parents: ["g08_antonio_cevallos", "g08_josefa_diaz"],
      bio: "María Bernardina Guerrero de Cevallos Díaz de Astudillos; esposa del General Juan Agea Chávez." },
    { id: "g07_pedro_basset", gen: 7, name: "Pedro Basset", years: "m. 1819", place: "Italia → México", branch: "agea", status: "verified",
      parents: ["g08_luigi_basset", "g08_geltrude"],
      bio: "Hijo de Luigi Basset y Geltrude Pisoni; casado con Cristina Garnier en 1819." },
    { id: "g07_cristina_garnier", gen: 7, name: "Cristina Garnier", years: "m. 1819", place: "Europa / México", branch: "agea", status: "verified",
      parents: [],
      bio: "Esposa de Pedro Basset y madre de Rosa Luisa Geltrude Basset Garnier." },
    { id: "g07_agustin_hermosa", gen: 7, name: "Agustín Rafael Hermosa Oscois", years: "1782–1838", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: ["g08_joaquin_hermosa", "g08_josefa_oscois"],
      bio: "Casado el 16 de marzo de 1818 en la Ciudad de México con María del Consuelo Velázquez de la Cadena Sierra." },
    { id: "g07_consuelo_vc", gen: 7, name: "María del Consuelo Velázquez de la Cadena", years: "n. 1801", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: ["g08_diego_vc", "g08_gpe_sierra"],
      bio: "Nacida hacia 1801 en la Ciudad de México; hermana del General José María Velázquez de la Cadena Sierra (1804–1878)." },
    { id: "g07_manuel_fuentes", gen: 7, name: "Manuel Fuentes Altamirano", years: "m. 1851", place: "Ciudad de México", branch: "fuentes", status: "verified",
      parents: [],
      bio: "Esposo de María de la Paz Peñarroja González." },
    { id: "g07_paz_penarroja", gen: 7, name: "María de la Paz Peñarroja González", years: "m. 1851", place: "Ciudad de México", branch: "fuentes", status: "verified",
      parents: ["g08_jose_luis_pen", "g08_encarnacion"],
      bio: "Hija de José Luis Peñarroja Andrade y María de la Encarnación González Santoyo." },

    // G08 (16)
    { id: "g08_jose_ant_pal", gen: 8, name: "José Antonio Palencia Centeno", years: "n. 1799", place: "Colima", branch: "palencia", status: "verified",
      parents: ["g09_antonio_casimiro", "g09_francisca_centeno"],
      bio: "Bautizado en San Felipe de Jesús, Colima (1799); casado el 11 de mayo de 1820 con Trinidad Herrera Alcaraz." },
    { id: "g08_trinidad", gen: 8, name: "Trinidad Herrera Alcaraz", years: "c. 1787", place: "Colima", branch: "palencia", status: "verified",
      parents: [], bio: "Originaria de Colima; esposa de José Antonio Marcos Palencia Centeno." },
    { id: "g08_antonio_ochoa", gen: 8, name: "Antonio Ochoa Gómez", years: "c. 1805", place: "Colima", branch: "palencia", status: "verified",
      parents: [], bio: "Padre de María Ramona Victoria Ochoa Barreto." },
    { id: "g08_refugio", gen: 8, name: "Refugio Barreto", years: "c. 1810", place: "Colima", branch: "palencia", status: "verified",
      parents: [], bio: "Madre de María Ramona Victoria Ochoa Barreto." },
    { id: "g08_jose_agea", gen: 8, name: "José Agea", years: "c. 1770", place: "Nueva España", branch: "agea", status: "verified",
      parents: [], bio: "Padre del General Juan Agea Chávez." },
    { id: "g08_juana_chavez", gen: 8, name: "Juana Chávez", years: "c. 1775", place: "Nueva España", branch: "agea", status: "verified",
      parents: [], bio: "Madre del General Juan Agea Chávez." },
    { id: "g08_antonio_cevallos", gen: 8, name: "Antonio Cevallos", years: "c. 1770", place: "Nueva España", branch: "agea", status: "verified",
      parents: [], bio: "Padre de María Bernardina Guerrero de Cevallos Díaz de Astudillos." },
    { id: "g08_josefa_diaz", gen: 8, name: "Josefa Ignacia Díaz de Astudillos", years: "c. 1775", place: "Nueva España", branch: "agea", status: "verified",
      parents: [], bio: "Esposa de Antonio Cevallos." },
    { id: "g08_luigi_basset", gen: 8, name: "Luigi Basset", years: "c. 1765", place: "Italia", branch: "agea", status: "verified",
      parents: [], bio: "Antepasado italiano de la rama Basset; padre de Pedro Basset." },
    { id: "g08_geltrude", gen: 8, name: "Geltrude Pisoni", years: "c. 1770", place: "Italia", branch: "agea", status: "verified",
      parents: [], bio: "Antepasada italiana; esposa de Luigi Basset." },
    { id: "g08_joaquin_hermosa", gen: 8, name: "Joaquín de Hermosa y Miranda", years: "m. 1777", place: "España → CDMX", branch: "cadena", status: "verified",
      parents: ["g09_agustin_hermosa_sr", "g09_juliana"],
      bio: "Casado el 29 de diciembre de 1777 en el Sagrario de la Catedral de México con Josefa Oscois Escoto." },
    { id: "g08_josefa_oscois", gen: 8, name: "Josefa Oscois Escoto", years: "†1815", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: ["g09_fco_oscois", "g09_maria_escoto"],
      bio: "Fallecida el 9 de abril de 1815 en la Ciudad de México." },
    { id: "g08_diego_vc", gen: 8, name: "Diego Velázquez de la Cadena Atienza", years: "1765–1817", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: ["g09_juan_isidro", "g09_ana_atienza"],
      bio: "Nacido hacia 1765 y fallecido en 1817; casado el 30 de mayo de 1793 con María Guadalupe Sierra Ladrón de Guevara." },
    { id: "g08_gpe_sierra", gen: 8, name: "María Guadalupe Sierra Ladrón de Guevara", years: "n. 1772", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: ["g09_jose_manuel_sierra", "g09_micaela_ladron"],
      bio: "Nacida en 1772 en la Ciudad de México; hija de José Manuel Sierra Herrera Calderón y María Micaela Ladrón de Guevara Mora." },
    { id: "g08_jose_luis_pen", gen: 8, name: "José Luis Peñarroja Andrade", years: "m. 1806", place: "Ciudad de México", branch: "fuentes", status: "verified",
      parents: ["g09_jose_leon", "g09_maria_andrade"],
      bio: "Casado en 1806 con María de la Encarnación González Santoyo." },
    { id: "g08_encarnacion", gen: 8, name: "Encarnación González Santoyo", years: "n. 1779", place: "Ciudad de México", branch: "fuentes", status: "verified",
      parents: ["g09_antonio_glz", "g09_ines_santoyo"],
      bio: "María de la Encarnación González Santoyo, hija de Antonio González Beato y María Inés Santoyo Vargas-Machuca." },

    // G09 (14)
    { id: "g09_antonio_casimiro", gen: 9, name: "Antonio Casimiro Palencia Luna", years: "m. 1795", place: "Colima", branch: "palencia", status: "verified",
      parents: ["g10_antonio_marcos", "g10_gertrudis"],
      bio: "Casado el 31 de agosto de 1795 en la parroquia de San Felipe de Jesús, Colima." },
    { id: "g09_francisca_centeno", gen: 9, name: "María Francisca Centeno Guedea", years: "m. 1795", place: "Colima", branch: "palencia", status: "verified",
      parents: ["g10_miguel_centeno", "g10_dolores_guedea"],
      bio: "Hija de Miguel Centeno y María Dolores Guedea en Colima." },
    { id: "g09_agustin_hermosa_sr", gen: 9, name: "Agustín Hermosa", years: "c. 1720", place: "España", branch: "cadena", status: "verified",
      parents: [], bio: "Padre de Joaquín de Hermosa y Miranda." },
    { id: "g09_juliana", gen: 9, name: "Juliana Miranda", years: "c. 1725", place: "España", branch: "cadena", status: "verified",
      parents: [], bio: "Madre de Joaquín de Hermosa y Miranda." },
    { id: "g09_fco_oscois", gen: 9, name: "Francisco Oscois", years: "c. 1725", place: "Nueva España", branch: "cadena", status: "verified",
      parents: [], bio: "Padre de Josefa Oscois Escoto." },
    { id: "g09_maria_escoto", gen: 9, name: "María Escoto", years: "c. 1730", place: "Nueva España", branch: "cadena", status: "verified",
      parents: [], bio: "Madre de Josefa Oscois Escoto." },
    { id: "g09_juan_isidro", gen: 9, name: "Juan Isidro Javier Velázquez de la Cadena", years: "n. 1699", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: ["g10_diego_vc_ord", "g10_maria_rosa"],
      bio: "Nacido el 31 de mayo de 1699; hijo de Diego Velázquez de la Cadena Orduña y María Rosa de Cervantes Casaus." },
    { id: "g09_ana_atienza", gen: 9, name: "Ana Micaela Atienza Ábrego", years: "s. XVIII", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: [], bio: "Esposa de Juan Isidro Javier Velázquez de la Cadena Cervantes." },
    { id: "g09_jose_manuel_sierra", gen: 9, name: "José Manuel Sierra Herrera Calderón", years: "c. 1745", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: [], bio: "Miembro de redes nobiliarias de la Ciudad de México." },
    { id: "g09_micaela_ladron", gen: 9, name: "María Micaela Ladrón de Guevara", years: "c. 1748", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: [], bio: "Esposa de José Manuel Sierra Herrera Calderón." },
    { id: "g09_jose_leon", gen: 9, name: "José León Peñarroja Saavedra", years: "c. 1750", place: "Nueva España", branch: "fuentes", status: "verified",
      parents: [], bio: "Padre de José Luis Peñarroja Andrade." },
    { id: "g09_maria_andrade", gen: 9, name: "María Andrade Herrera", years: "c. 1754", place: "Nueva España", branch: "fuentes", status: "verified",
      parents: ["g10_juan_andrade", "g10_bernarda"],
      bio: "Hija de Juan Andrade Superbiela y Bernarda Herrera." },
    { id: "g09_antonio_glz", gen: 9, name: "Antonio González Beato", years: "m. c. 1780", place: "Ciudad de México", branch: "fuentes", status: "verified",
      parents: ["g10_juan_glz", "g10_maria_beato"],
      bio: "Hijo de Juan González y María Beato; casado con María Inés Santoyo Vargas-Machuca." },
    { id: "g09_ines_santoyo", gen: 9, name: "María Inés Santoyo Vargas-Machuca", years: "c. 1762", place: "Ciudad de México", branch: "fuentes", status: "verified",
      parents: ["g10_diego_ibar", "g10_manuela_vargas"],
      bio: "Hija de Diego Ibar-Santoyo y Manuela Vargas-Machuca Pereira." },

    // G10 (12)
    { id: "g10_antonio_marcos", gen: 10, name: "Antonio Marcos Palencia", years: "c. 1745", place: "Colima", branch: "palencia", status: "verified",
      parents: [], bio: "Registro más antiguo documentado del tronco Palencia en Colima." },
    { id: "g10_gertrudis", gen: 10, name: "Gertrudis Luna", years: "c. 1748", place: "Colima", branch: "palencia", status: "verified",
      parents: [], bio: "Esposa de Antonio Marcos Palencia en Colima." },
    { id: "g10_miguel_centeno", gen: 10, name: "Miguel Centeno", years: "c. 1748", place: "Colima", branch: "palencia", status: "verified",
      parents: [], bio: "Padre de María Francisca Centeno Guedea." },
    { id: "g10_dolores_guedea", gen: 10, name: "María Dolores Guedea", years: "c. 1750", place: "Colima", branch: "palencia", status: "verified",
      parents: [], bio: "Madre de María Francisca Centeno Guedea." },
    { id: "g10_diego_vc_ord", gen: 10, name: "Cap. Diego Velázquez de la Cadena Orduña", years: "1668–1753", place: "Veracruz · CDMX", branch: "cadena", status: "verified",
      parents: ["g11_juan_vc", "g11_juana_orduna"],
      bio: "Nacido el 8 de marzo de 1668 en el Ingenio San Pedro de Buenavista, Veracruz; Caballero de la Orden de Santiago y teniente de maestre de campo general. Casado en 1698 con María Rosa de Cervantes Casaus." },
    { id: "g10_maria_rosa", gen: 10, name: "María Rosa de Cervantes Casaus", years: "c. 1672", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: ["g11_gonzalo_cerv", "g11_isabel_vazquez"],
      bio: "Miembro de la Casa de Gómez de Cervantes en la Nueva España." },
    { id: "g10_juan_andrade", gen: 10, name: "Juan Andrade Superbiela", years: "c. 1725", place: "Nueva España", branch: "fuentes", status: "verified",
      parents: [], bio: "Padre de María Andrade Herrera." },
    { id: "g10_bernarda", gen: 10, name: "Bernarda Herrera", years: "c. 1728", place: "Nueva España", branch: "fuentes", status: "verified",
      parents: [], bio: "Madre de María Andrade Herrera." },
    { id: "g10_juan_glz", gen: 10, name: "Juan González", years: "c. 1725", place: "Nueva España", branch: "fuentes", status: "verified",
      parents: [], bio: "Padre de Antonio González Beato." },
    { id: "g10_maria_beato", gen: 10, name: "María Beato", years: "c. 1728", place: "Nueva España", branch: "fuentes", status: "verified",
      parents: [], bio: "Madre de Antonio González Beato." },
    { id: "g10_diego_ibar", gen: 10, name: "Diego Ibar-Santoyo", years: "m. 1746", place: "Ciudad de México", branch: "fuentes", status: "verified",
      parents: ["g11_diego_ibar_sr", "g11_teresa_flores"],
      bio: "Casado el 1 de noviembre de 1746 en la parroquia de San Miguel Arcángel, Ciudad de México." },
    { id: "g10_manuela_vargas", gen: 10, name: "Manuela Vargas-Machuca Pereira", years: "m. 1746", place: "Ciudad de México", branch: "fuentes", status: "verified",
      parents: [], bio: "Esposa de Diego Ibar-Santoyo." },

    // G11 (6)
    { id: "g11_juan_vc", gen: 11, name: "Cap. Juan Velázquez de la Cadena", years: "1642–1729", place: "CDMX · Oaxaca", branch: "featured", status: "verified",
      photo: "fotos_reales/10_sor_juana_cabrera.jpg",
      parents: ["g12_juan_v_leon", "g12_catalina_cab"],
      bio: "Capitán del Batallón de México y Alcalde Mayor de Miahuatlán y Tehuacán. Hermano carnal de Pedro Velázquez de la Cadena (quien pagó la dote religiosa de Sor Juana Inés de la Cruz) y de Fray Diego Velázquez de la Cadena." },
    { id: "g11_juana_orduna", gen: 11, name: "Juana de Orduña y Sosa", years: "bap. 1649", place: "Veracruz", branch: "cadena", status: "verified",
      parents: ["g12_antonio_orduna", "g12_juana_sosa"],
      bio: "Bautizada el 20 de mayo de 1649 en el Ingenio San Pedro de Buenavista, Veracruz; heredera del ingenio familiar." },
    { id: "g11_gonzalo_cerv", gen: 11, name: "Cap. Gonzalo de Cervantes Casaus Altamirano", years: "c. 1645", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: [], bio: "Capitán de la Casa de Gómez de Cervantes Altamirano y Castilla en la Ciudad de México." },
    { id: "g11_isabel_vazquez", gen: 11, name: "Isabel Vázquez Garay", years: "c. 1650", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: [], bio: "Madre de María Rosa de Cervantes Casaus." },
    { id: "g11_diego_ibar_sr", gen: 11, name: "Diego Ibar-Santoyo (padre)", years: "c. 1695", place: "Nueva España", branch: "fuentes", status: "verified",
      parents: [], bio: "Padre de Diego Ibar-Santoyo." },
    { id: "g11_teresa_flores", gen: 11, name: "María Teresa Flores", years: "c. 1698", place: "Nueva España", branch: "fuentes", status: "verified",
      parents: [], bio: "Madre de Diego Ibar-Santoyo." },

    // G12 (4)
    { id: "g12_juan_v_leon", gen: 12, name: "Juan Velázquez de León", years: "n. c. 1568", place: "Cuenca → Zacualpan", branch: "cadena", status: "verified",
      parents: ["g13_amaro", "g13_maria_lopez"],
      bio: "Hidalgo originario de Torrubia del Campo (Cuenca, España) que hizo fortuna en las minas de plata de Zacualpan; casado en 1606 en la Catedral de México con Catalina Caballero de la Cadena." },
    { id: "g12_catalina_cab", gen: 12, name: "Catalina Caballero de la Cadena", years: "m. 1606", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: ["g13_mateo_cab", "g13_fco_cadena"],
      bio: "Hija de Mateo Caballero Sedeño y Francisca de la Cadena Vargas; cofundadora del linaje Velázquez de la Cadena." },
    { id: "g12_antonio_orduna", gen: 12, name: "Antonio de Orduña Luyando", years: "n. 1622", place: "Veracruz", branch: "cadena", status: "verified",
      parents: ["g13_diego_orduna", "g13_ana_guad"],
      bio: "Nacido el 16 de septiembre de 1622 en el Ingenio San Pedro de Buenavista, Veracruz." },
    { id: "g12_juana_sosa", gen: 12, name: "Juana María de Sosa y Farfán de los Godos", years: "bap. 1633", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: ["g13_fernando_sosa", "g13_juana_farfan"],
      bio: "Bautizada el 12 de noviembre de 1633 en la Ciudad de México." },

    // G13 (8)
    { id: "g13_amaro", gen: 13, name: "Amaro Velázquez", years: "c. 1540", place: "Cuenca, España", branch: "cadena", status: "verified",
      parents: [], bio: "Vecino hidalgo de Torrubia del Campo, Cuenca, España." },
    { id: "g13_maria_lopez", gen: 13, name: "María López", years: "c. 1545", place: "Cuenca, España", branch: "cadena", status: "verified",
      parents: [], bio: "Esposa de Amaro Velázquez en Torrubia del Campo." },
    { id: "g13_mateo_cab", gen: 13, name: "Mateo Caballero Sedeño", years: "c. 1560", place: "Zacatecas · CDMX", branch: "cadena", status: "verified",
      parents: ["g14_alonso_cab", "g14_catalina_sedeno"],
      bio: "Hijo del primer Factor de la Caja Real de Zacatecas, Alonso Caballero." },
    { id: "g13_fco_cadena", gen: 13, name: "Francisca de la Cadena Vargas", years: "c. 1565", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: ["g14_baltasar", "g14_mariana_vargas"],
      bio: "Hija de Baltasar de la Cadena Sotomayor y Mariana de Vargas." },
    { id: "g13_diego_orduna", gen: 13, name: "Cap. Diego de Orduña Luyando", years: "c. 1590", place: "Veracruz · Xalapa", branch: "cadena", status: "verified",
      parents: [], bio: "Capitán ligado a las haciendas e ingenios azucareros de Veracruz." },
    { id: "g13_ana_guad", gen: 13, name: "Ana de Guadalajara del Castillo", years: "c. 1595", place: "Veracruz · CDMX", branch: "cadena", status: "verified",
      parents: [], bio: "Esposa del capitán Diego de Orduña Luyando." },
    { id: "g13_fernando_sosa", gen: 13, name: "Gral. Fernando de Sosa Suárez", years: "c. 1600", place: "CDMX · Veracruz", branch: "cadena", status: "verified",
      parents: [], bio: "General y Caballero de la Orden de Santiago." },
    { id: "g13_juana_farfan", gen: 13, name: "Juana Farfán de los Godos", years: "c. 1605", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: [], bio: "Esposa del general Fernando de Sosa Suárez." },

    // G14 (4)
    { id: "g14_alonso_cab", gen: 14, name: "Alonso Caballero", years: "s. XVI", place: "Cuenca → Zacatecas", branch: "cadena", status: "verified",
      parents: [], bio: "Originario de Tarancón (Cuenca); primer Factor de la Caja Real de Zacatecas." },
    { id: "g14_catalina_sedeno", gen: 14, name: "Catalina Sedeño", years: "s. XVI", place: "El Espinar, Segovia", branch: "cadena", status: "verified",
      parents: [], bio: "Natural de la Villa del Espinar, Segovia, España." },
    { id: "g14_baltasar", gen: 14, name: "Baltasar de la Cadena Sotomayor", years: "bap. 1540", place: "CDMX · Pachuca", branch: "cadena", status: "verified",
      parents: ["g15_antonio_cadena", "g15_francisca_soto"],
      bio: "Bautizado en el Sagrario de la Catedral de México el 29 de julio de 1540; heredó la encomienda de Pachuca." },
    { id: "g14_mariana_vargas", gen: 14, name: "Mariana de Vargas", years: "c. 1545", place: "Ciudad de México", branch: "cadena", status: "verified",
      parents: ["g15_juan_baeza", "g15_ines_vargas"],
      bio: "Hija del comendador Juan Baeza de Herrera y de Inés de Vargas." },

    // G15 (4)
    { id: "g15_antonio_cadena", gen: 15, name: "Antonio de la Cadena Maluenda", years: "c. 1495–s. XVI", place: "Sevilla → CDMX (1524)", branch: "featured", status: "verified",
      photo: "fotos_reales/05_vista_sevilla_s16.jpg",
      parents: ["g16_pedro_maluenda", "g16_catalina_cadena"],
      bio: "Llegó a la Nueva España en 1524. Alcalde Ordinario de la Ciudad de México, Factor y Tesorero de la Real Hacienda, minero y encomendero de Pachuca; su casona dio nombre a la histórica Calle de Cadena (hoy Venustiano Carranza)." },
    { id: "g15_francisca_soto", gen: 15, name: "Francisca de Sotomayor", years: "m. c. 1536", place: "Sevilla → Pachuca", branch: "cadena", status: "verified",
      parents: ["g16_pedro_diaz_soto", "g16_leonor_torres"],
      bio: "Encomendera de Pachuca; casada con Antonio de la Cadena Maluenda hacia 1536." },
    { id: "g15_juan_baeza", gen: 15, name: "Juan Baeza de Herrera", years: "c. 1515", place: "España / Nueva España", branch: "cadena", status: "verified",
      parents: [], bio: "Comendador de la Orden de Cristo." },
    { id: "g15_ines_vargas", gen: 15, name: "Inés de Vargas", years: "c. 1520", place: "España / Nueva España", branch: "cadena", status: "verified",
      parents: [], bio: "Esposa de Juan Baeza de Herrera." },

    // G16 (4)
    { id: "g16_pedro_maluenda", gen: 16, name: "Lic. Pedro de Maluenda", years: "c. 1465–1505", place: "Burgos · Zamora · Sevilla", branch: "cadena", status: "verified",
      parents: ["g17_hernando_mal", "g17_romero"],
      bio: "Letrado castellano, Corregidor de Zamora y Juez de Alzadas en Sevilla, donde falleció hacia 1505." },
    { id: "g16_catalina_cadena", gen: 16, name: "Catalina de la Cadena y Martínez de Lerma", years: "c. 1470", place: "Burgos · Sevilla", branch: "cadena", status: "verified",
      parents: [], bio: "Dama burgalesa de cuyo apellido tomaron nombre sus hijos Antonio y Luis de la Cadena." },
    { id: "g16_pedro_diaz_soto", gen: 16, name: "Bach. Pedro Díaz de Sotomayor", years: "c. 1485", place: "Sevilla, España", branch: "cadena", status: "verified",
      parents: ["g17_gonzalo_soto", "g17_francisca_alonso"],
      bio: "Bachiller y vecino de Sevilla." },
    { id: "g16_leonor_torres", gen: 16, name: "Leonor de Torres", years: "c. 1490", place: "Sevilla, España", branch: "cadena", status: "verified",
      parents: [], bio: "Esposa de Pedro Díaz de Sotomayor en Sevilla." },

    // G17 (4)
    { id: "g17_hernando_mal", gen: 17, name: "Hernando de Maluenda y Ruiz", years: "c. 1440–1500", place: "Burgos, Castilla", branch: "cadena", status: "verified",
      parents: ["g18_alvar_mal", "g18_teresa_ruiz"],
      bio: "Tesorero de la Casa de la Moneda de Burgos a finales del siglo XV." },
    { id: "g17_romero", gen: 17, name: "Dama Romero", years: "c. 1445", place: "Salamanca · Burgos", branch: "cadena", status: "verified",
      parents: [], bio: "Natural de Salamanca; esposa de Hernando de Maluenda." },
    { id: "g17_gonzalo_soto", gen: 17, name: "Gonzalo de Sotomayor", years: "c. 1455", place: "Sevilla, España", branch: "cadena", status: "verified",
      parents: [], bio: "Vecino de Sevilla en el siglo XV." },
    { id: "g17_francisca_alonso", gen: 17, name: "Francisca Alonso", years: "c. 1460", place: "Sevilla, España", branch: "cadena", status: "verified",
      parents: [], bio: "Esposa de Gonzalo de Sotomayor." },

    // G18 (2)
    { id: "g18_alvar_mal", gen: 18, name: "Álvar Rodríguez de Maluenda", years: "c. 1405–1470s", place: "Burgos, Castilla", branch: "cadena", status: "verified",
      parents: ["g19_juan_garces", "g19_maria_nunez"],
      bio: "Regidor de Burgos y Alcaide de Lara; primo hermano del humanista y obispo Don Alonso de Cartagena." },
    { id: "g18_teresa_ruiz", gen: 18, name: "Teresa Ruiz (de Villena)", years: "c. 1410", place: "Burgos, Castilla", branch: "cadena", status: "verified",
      parents: [], bio: "Esposa de Álvar Rodríguez de Maluenda." },

    // G19 (2)
    { id: "g19_juan_garces", gen: 19, name: "Juan Garcés Rodríguez de Maluenda", years: "c. 1370–1430s", place: "Calatayud · Burgos", branch: "cadena", status: "verified",
      parents: [], bio: "Patriarca de la casa mercantil de los Maluenda en Burgos, dedicada al comercio internacional de lana." },
    { id: "g19_maria_nunez", gen: 19, name: "María Núñez Ha-Leví (de Cartagena)", years: "c. 1375–1430s", place: "Burgos, Castilla", branch: "featured", status: "verified",
      photo: "fotos_reales/01_pablo_santa_maria.jpg",
      parents: [], bio: "Hermana carnal de Shlomo Ha-Leví (Don Pablo de Santa María, Obispo de Burgos y Canciller Mayor de Castilla) y tía del gran humanista Alonso de Cartagena." }
  ];

  // =========================================================================
  // MOTOR DE POSICIONAMIENTO SIN SOLAPAMIENTOS (19 FILAS x 2400 PX)
  // =========================================================================
  const SVG_W = 2480;
  const LEFT_PAD = 88;
  const RIGHT_PAD = 36;
  const USABLE_W = SVG_W - LEFT_PAD - RIGHT_PAD;
  const ROW_H = 82;
  const TOP_PAD = 42;
  const SVG_H = TOP_PAD + 19 * ROW_H + 34;

  const nodeMap = new Map();
  TREE_NODES.forEach(n => nodeMap.set(n.id, n));

  const childMap = new Map();
  TREE_NODES.forEach(n => {
    (n.parents || []).forEach(pid => {
      if (!childMap.has(pid)) childMap.set(pid, []);
      childMap.get(pid).push(n.id);
    });
  });

  function computeLayout() {
    const byGen = {};
    for (let g = 1; g <= 19; g++) byGen[g] = [];
    TREE_NODES.forEach(n => byGen[n.gen].push(n));

    const pos = {};

    for (let g = 1; g <= 19; g++) {
      const row = byGen[g];
      const count = row.length;
      const y = TOP_PAD + (g - 1) * ROW_H;
      const h = count >= 14 ? 54 : 50;
      const gap = count >= 14 ? 9 : count >= 10 ? 14 : 22;
      const maxW = Math.floor((USABLE_W - gap * (count - 1)) / count);
      const w = Math.min(count <= 2 ? 248 : count <= 4 ? 228 : count <= 8 ? 204 : 168, maxW);

      // Ideal x based on child center if available, else evenly distributed
      let items = row.map((n, i) => {
        const ch = childMap.get(n.id) || [];
        let targetX;
        if (g === 1) {
          targetX = LEFT_PAD + USABLE_W / 2;
        } else if (count >= 12) {
          // Full-row uniform distribution preserves clean architectural grid like reference
          const totalW = count * w + (count - 1) * gap;
          const startX = LEFT_PAD + (USABLE_W - totalW) / 2;
          targetX = startX + i * (w + gap) + w / 2;
        } else if (ch.length && pos[ch[0]]) {
          const parentList = nodeMap.get(ch[0]).parents || [];
          const pIdx = parentList.indexOf(n.id);
          const childX = pos[ch[0]].cx;
          const spread = count <= 2 ? 210 : count <= 4 ? 150 : 112;
          targetX = childX + (pIdx === 0 ? -spread : spread);
        } else {
          const totalW = count * w + (count - 1) * gap;
          const startX = LEFT_PAD + (USABLE_W - totalW) / 2;
          targetX = startX + i * (w + gap) + w / 2;
        }
        return { n, cx: targetX, w, h, y };
      });

      // Collision avoidance pass (left-to-right + right-to-left clamp)
      const minLeft = LEFT_PAD + w / 2;
      const maxRight = LEFT_PAD + USABLE_W - w / 2;
      for (let i = 0; i < items.length; i++) {
        if (items[i].cx < minLeft) items[i].cx = minLeft;
        if (i > 0) {
          const minX = items[i - 1].cx + w + gap;
          if (items[i].cx < minX) items[i].cx = minX;
        }
      }
      for (let i = items.length - 1; i >= 0; i--) {
        if (items[i].cx > maxRight) items[i].cx = maxRight;
        if (i < items.length - 1) {
          const maxX = items[i + 1].cx - w - gap;
          if (items[i].cx > maxX) items[i].cx = maxX;
        }
      }

      // Gently center sparse rows (<= 6 nodes) if shifted off-center
      if (count <= 6 && g >= 11) {
        const spanLeft = items[0].cx - w / 2;
        const spanRight = items[items.length - 1].cx + w / 2;
        const mid = (spanLeft + spanRight) / 2;
        const targetMid = LEFT_PAD + USABLE_W / 2;
        const shift = (targetMid - mid) * 0.55;
        items.forEach(it => { it.cx = Math.max(minLeft, Math.min(maxRight, it.cx + shift)); });
      }

      items.forEach(it => {
        pos[it.n.id] = { cx: it.cx, cy: it.y + it.h / 2, x: it.cx - it.w / 2, y: it.y, w: it.w, h: it.h };
      });
    }
    return pos;
  }

  function wrapLines(text, maxChars) {
    const words = text.split(/\s+/);
    const lines = [];
    let curr = "";
    for (const word of words) {
      if (!curr) {
        curr = word;
      } else if ((curr + " " + word).length <= maxChars) {
        curr += " " + word;
      } else {
        lines.push(curr);
        curr = word;
      }
    }
    if (curr) lines.push(curr);
    if (lines.length > 3) {
      return [lines[0], lines[1], lines.slice(2).join(" ").slice(0, maxChars - 1) + "…"];
    }
    return lines;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getLineageIds(startId) {
    const set = new Set([startId]);
    const up = [startId];
    while (up.length) {
      const n = nodeMap.get(up.shift());
      if (!n) continue;
      (n.parents || []).forEach(pid => { if (!set.has(pid)) { set.add(pid); up.push(pid); } });
    }
    const down = [startId];
    while (down.length) {
      const cid = down.shift();
      (childMap.get(cid) || []).forEach(ch => { if (!set.has(ch)) { set.add(ch); down.push(ch); } });
    }
    return set;
  }

  function buildTreeSvgString(pos) {
    let edges = "";
    let nodes = "";
    let labels = "";

    // Generation left margin numbers 01..19
    for (let g = 1; g <= 19; g++) {
      const cy = TOP_PAD + (g - 1) * ROW_H + 26;
      const num = String(g).padStart(2, "0");
      labels += `<text x="38" y="${cy + 4}" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#8C8376">${num}</text>`;
      labels += `<line x1="66" y1="${cy}" x2="${SVG_W - 26}" y2="${cy}" stroke="#ECE6DA" stroke-width="0.7" />`;
    }

    // Smooth curved Bezier connectors
    TREE_NODES.forEach(n => {
      const c = pos[n.id];
      if (!c) return;
      (n.parents || []).forEach(pid => {
        const p = pos[pid];
        if (!p) return;
        const x1 = c.cx;
        const y1 = c.y + c.h;
        const x2 = p.cx;
        const y2 = p.y;
        const midY = y1 + (y2 - y1) * 0.52;
        const isDashed = n.bridgeParents || n.status === "open";
        const stroke = isDashed ? "#B46747" : "#B8B0A3";
        const dash = isDashed ? ' stroke-dasharray="4 4"' : "";
        edges += `<path class="tree-edge" data-from="${n.id}" data-to="${pid}" d="M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="1.35"${dash} />`;
      });
    });

    // Nodes
    TREE_NODES.forEach(n => {
      const b = pos[n.id];
      const st = BRANCH_STYLES[n.branch] || BRANCH_STYLES.cadena;
      const isOpen = n.status === "open" || n.status === "bridge";
      const dash = isOpen ? ' stroke-dasharray="4 3"' : "";
      const strokeColor = isOpen ? "#A66549" : st.stroke;
      const maxChars = Math.max(14, Math.floor((b.w - 14) / 6.3));
      const lines = wrapLines(n.name, maxChars);
      const fontSize = b.w < 145 ? 10.6 : b.w < 175 ? 11.4 : 12.6;
      const lineStep = fontSize + 2.5;
      const totalTextH = lines.length * lineStep;
      const startY = b.cy - totalTextH / 2 + fontSize * 0.78;

      const textSvg = lines.map((ln, idx) =>
        `<text x="${b.cx.toFixed(1)}" y="${(startY + idx * lineStep).toFixed(1)}" text-anchor="middle" font-family="Iowan Old Style, Palatino Linotype, Georgia, serif" font-size="${fontSize}" font-weight="${n.branch === "root" || n.branch === "featured" ? "700" : "500"}" fill="${st.text}">${esc(ln)}</text>`
      ).join("");

      const badgeSvg = isOpen
        ? `<g transform="translate(${(b.x + b.w - 2).toFixed(1)}, ${(b.y + 2).toFixed(1)})">
             <circle r="7.5" fill="#A65E3F" stroke="#F7F5EE" stroke-width="1.5" />
             <text x="0" y="3" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF">?</text>
           </g>`
        : "";

      nodes += `
        <g class="tree-node" data-id="${n.id}" style="cursor:pointer;">
          <rect x="${b.x.toFixed(1)}" y="${b.y.toFixed(1)}" width="${b.w.toFixed(1)}" height="${b.h.toFixed(1)}" rx="7" ry="7" fill="${st.fill}" stroke="${strokeColor}" stroke-width="${n.branch === "root" || n.branch === "featured" ? "1.6" : "1.1"}"${dash} />
          ${textSvg}
          ${badgeSvg}
        </g>
      `;
    });

    return `
      <svg id="pedigree-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SVG_W} ${SVG_H}" width="${SVG_W}" height="${SVG_H}" style="display:block; background:#F7F5EE;">
        <rect x="0" y="0" width="${SVG_W}" height="${SVG_H}" fill="#F7F5EE" />
        <g id="layer-guides">${labels}</g>
        <g id="layer-edges">${edges}</g>
        <g id="layer-nodes">${nodes}</g>
      </svg>
    `;
  }

  // Export clean high-resolution PNG poster (2x scale)
  function downloadPosterPng(svgEl) {
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svgEl);
    const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const scale = 1.8;
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(SVG_W * scale);
      canvas.height = Math.round(SVG_H * scale);
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#F7F5EE";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = "arbol-19-generaciones-familia-palencia.png";
      a.href = canvas.toDataURL("image/png");
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };
    img.src = url;
  }

  // Mount interactive tree inside a given container
  window.mountPedigreeTree = function (container) {
    const pos = computeLayout();
    const svgHtml = buildTreeSvgString(pos);

    container.innerHTML = `
      <section class="tree-shell">
        <div class="tree-header">
          <div>
            <div class="kicker">Diagrama Genealógico · Generaciones 01 a 19</div>
            <h2 class="tree-title">Árbol completo de la familia Lecourtois Palencia</h2>
            <p class="tree-sub">
              109 antepasados dispuestos en orden descendente de la generación 01 (presente) a la generación 19 (Burgos, c. 1370). Pase el cursor sobre cualquier recuadro para seguir su línea directa o selecciónelo para consultar su ficha histórica.
            </p>
          </div>
          <div class="tree-controls">
            <button type="button" class="font-toggle" id="t-zoom-out" aria-label="Alejar">−</button>
            <button type="button" class="font-toggle" id="t-zoom-fit">Ajustar</button>
            <button type="button" class="font-toggle" id="t-zoom-in" aria-label="Acercar">+</button>
            <button type="button" class="editorial-btn" id="t-download" style="padding:8px 15px; font-size:13.5px;">
              Descargar lámina (PNG)
            </button>
          </div>
        </div>

        <div class="tree-legend">
          <span><i style="background:#1F4E3D"></i>Figuras históricas clave</span>
          <span><i style="background:#EADBC6; border:1px solid #CBB597"></i>Lecourtois · Islas</span>
          <span><i style="background:#D9E6D6; border:1px solid #B2C8AE"></i>Hidalgo de la Mancha</span>
          <span><i style="background:#D9E4EC; border:1px solid #AFC3D4"></i>Palencia (Colima → CDMX)</span>
          <span><i style="background:#EED6CF; border:1px solid #D1AEA4"></i>Agea · Basset (Italia)</span>
          <span><i style="background:#DCE3E9; border:1px solid #B2C1CE"></i>Hermosa · Velázquez de la Cadena · Maluenda</span>
          <span><i style="background:#FAF7F0; border:1.5px dashed #A66549"></i>Rama abierta o enlace por confirmar con acta</span>
        </div>

        <div class="tree-viewport" id="tree-viewport">
          <div class="tree-canvas-inner" id="tree-canvas-inner">
            ${svgHtml}
          </div>
        </div>

        <aside class="tree-drawer" id="tree-drawer" aria-live="polite"></aside>
      </section>
    `;

    const viewport = container.querySelector("#tree-viewport");
    const inner = container.querySelector("#tree-canvas-inner");
    const svg = container.querySelector("#pedigree-svg");
    const drawer = container.querySelector("#tree-drawer");

    let zoom = 1;
    function applyFit() {
      const avail = viewport.clientWidth - 16;
      zoom = Math.max(0.32, Math.min(1, avail / SVG_W));
      applyZoom();
    }
    function applyZoom() {
      svg.style.width = `${Math.round(SVG_W * zoom)}px`;
      svg.style.height = `${Math.round(SVG_H * zoom)}px`;
    }

    container.querySelector("#t-zoom-in").addEventListener("click", () => {
      zoom = Math.min(1.5, zoom + 0.16);
      applyZoom();
    });
    container.querySelector("#t-zoom-out").addEventListener("click", () => {
      zoom = Math.max(0.3, zoom - 0.16);
      applyZoom();
    });
    container.querySelector("#t-zoom-fit").addEventListener("click", applyFit);
    container.querySelector("#t-download").addEventListener("click", () => downloadPosterPng(svg));

    // Highlight direct lineage on hover / select
    let activeId = null;

    function highlight(id) {
      const nodes = svg.querySelectorAll(".tree-node");
      const edges = svg.querySelectorAll(".tree-edge");
      if (!id) {
        nodes.forEach(el => { el.style.opacity = "1"; });
        edges.forEach(el => { el.style.opacity = "1"; el.setAttribute("stroke-width", "1.35"); });
        return;
      }
      const set = getLineageIds(id);
      nodes.forEach(el => {
        el.style.opacity = set.has(el.dataset.id) ? "1" : "0.24";
      });
      edges.forEach(el => {
        const hit = set.has(el.dataset.from) && set.has(el.dataset.to);
        el.style.opacity = hit ? "1" : "0.14";
        el.setAttribute("stroke-width", hit ? "2.3" : "1.1");
      });
    }

    function showDrawer(id) {
      const n = nodeMap.get(id);
      if (!n) return;
      activeId = id;
      highlight(id);

      const parents = (n.parents || []).map(pid => nodeMap.get(pid)).filter(Boolean);
      const kids = (childMap.get(id) || []).map(cid => nodeMap.get(cid)).filter(Boolean);
      const statusText = n.status === "verified"
        ? "Confirmado en archivos históricos"
        : n.status === "bridge"
        ? "Enlace probable — por confirmar con acta civil de nacimiento"
        : n.status === "open"
        ? "Rama abierta a investigación documental"
        : "Registro familiar";

      drawer.innerHTML = `
        <div class="drawer-bar">
          <span>Generación ${String(n.gen).padStart(2, "0")} · ${esc(n.years)}</span>
          <button type="button" class="font-toggle" id="drawer-close">Cerrar</button>
        </div>
        <div class="drawer-grid">
          ${n.photo ? `<img class="drawer-photo" src="${n.photo}" alt="${esc(n.name)}" />` : ""}
          <div>
            <h3>${esc(n.name)}</h3>
            <div class="drawer-meta">${esc(n.place)} · ${esc(statusText)}</div>
            <p>${esc(n.bio)}</p>
            <div class="drawer-links">
              ${parents.length ? `<div><strong>Padres (G${String(n.gen + 1).padStart(2, "0")}):</strong> ${parents.map(p => `<button type="button" class="drawer-jump" data-jump="${p.id}">${esc(p.name)}</button>`).join(" · ")}</div>` : ""}
              ${kids.length ? `<div><strong>Descendencia directa (G${String(n.gen - 1).padStart(2, "0")}):</strong> ${kids.map(k => `<button type="button" class="drawer-jump" data-jump="${k.id}">${esc(k.name)}</button>`).join(" · ")}</div>` : ""}
            </div>
          </div>
        </div>
      `;
      drawer.classList.add("open");
      drawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
      drawer.querySelector("#drawer-close").addEventListener("click", () => {
        activeId = null;
        highlight(null);
        drawer.classList.remove("open");
      });
      drawer.querySelectorAll("[data-jump]").forEach(btn => {
        btn.addEventListener("click", () => showDrawer(btn.dataset.jump));
      });
    }

    svg.querySelectorAll(".tree-node").forEach(el => {
      el.addEventListener("mouseenter", () => { if (!activeId) highlight(el.dataset.id); });
      el.addEventListener("mouseleave", () => { if (!activeId) highlight(null); });
      el.addEventListener("click", () => showDrawer(el.dataset.id));
    });

    requestAnimationFrame(applyFit);
  };
})();
