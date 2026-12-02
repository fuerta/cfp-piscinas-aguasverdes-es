export type Locale = "es" | "en" | "de" | "pl"

export interface Translation {
  seo: {
    title: string
    description: string
    keywords: string
    ogLocale: string
  }
  header: {
    logo: string
    nav: {
      overview: string
      safety: string
      nature: string
      access: string
      surroundings: string
      faq: string
    }
  }
  hero: {
    eyebrow: string
    title: string
    subtitle: string
    scroll: string
    altImage: string
    stats: readonly {
      label: string
      value: string
    }[]
  }
  intro: {
    eyebrow: string
    title: string
    lead: string
    p1: string
    p2: string
    p3: string
    p4: string
    highlights: readonly {
      title: string
      description: string
    }[]
  }
  info: {
    eyebrow: string
    title: string
    subtitle: string
    cards: readonly {
      title: string
      description: string
      warning: string
    }[]
  }
  nature: {
    eyebrow: string
    title: string
    subtitle: string
    marineTitle: string
    marineText: string
    coastalTitle: string
    coastalText: string
    ethicsTitle: string
    ethicsItems: readonly string[]
  }
  map: {
    eyebrow: string
    title: string
    subtitle: string
    stepsTitle: string
    steps: readonly {
      title: string
      description: string
    }[]
    distancesTitle: string
    distances: readonly {
      from: string
      time: string
      route: string
    }[]
    municipality: string
    municipalityValue: string
    coordinates: string
    coordinatesValue: string
    roadType: string
    roadTypeValue: string
  }
  surroundings: {
    eyebrow: string
    title: string
    subtitle: string
    places: readonly {
      name: string
      distance: string
      description: string
    }[]
    stayNote: {
      title: string
      beforeLink: string
      linkText: string
      afterLink: string
    }
  }
  faq: {
    eyebrow: string
    title: string
    subtitle: string
    items: readonly {
      question: string
      answer: string
    }[]
  }
  footer: {
    disclaimer: string
    copyright: string
  }
}

export const translations = {
  es: {
    seo: {
      title: "Piscinas Naturales de Aguas Verdes, Fuerteventura | Guía Completa y Mareas",
      description:
        "Guía completa de las Piscinas Naturales de Aguas Verdes (Playa del Valle, Betancuria) en Fuerteventura: 6 km de charcos volcánicos, mareas, cómo llegar, seguridad, fauna y qué ver cerca.",
      keywords:
        "Piscinas Naturales Aguas Verdes, Aguas Verdes Fuerteventura, Playa del Valle Betancuria, Charco de los Peñascos, charcos naturales Fuerteventura, mareas Aguas Verdes, qué ver en Betancuria, costa oeste Fuerteventura",
      ogLocale: "es_ES",
    },
    header: {
      logo: "Aguas Verdes",
      nav: {
        overview: "El Paraje",
        safety: "Mareas y Seguridad",
        nature: "Fauna y Geología",
        access: "Cómo Llegar",
        surroundings: "Entorno",
        faq: "Preguntas",
      },
    },
    hero: {
      eyebrow: "Parque Rural de Betancuria · Costa Oeste de Fuerteventura",
      title: "Piscinas Naturales de Aguas Verdes",
      subtitle:
        "Seis kilómetros de charcos volcánicos de aguas color esmeralda esculpidos por el Atlántico junto a Playa del Valle",
      scroll: "Explorar la guía",
      altImage:
        "Piscinas naturales volcánicas de Aguas Verdes y Charco de los Peñascos en la costa oeste de Fuerteventura durante la bajamar",
      stats: [
        { label: "Extensión costera", value: "~6 km de charcos" },
        { label: "Ubicación", value: "Playa del Valle, Betancuria" },
        { label: "Momento seguro", value: "Solo en bajamar" },
        { label: "Entorno", value: "Virgen y acceso libre" },
      ],
    },
    intro: {
      eyebrow: "Patrimonio Natural y Geológico",
      title: "Donde el Atlántico esculpe la roca volcánica más antigua de Canarias",
      lead: "Lejos de los extensos arenales turísticos del este y del sur, el litoral occidental de Fuerteventura conserva un paisaje indómito de acantilados oscuros, silencio y pozas marinas cristalinas.",
      p1: "En el municipio histórico de Betancuria se extienden las <strong>Piscinas Naturales de Aguas Verdes</strong> —conocidas también en la toponimia local como el <em>Charco de los Peñascos</em>—: una sucesión de más de seis kilómetros de calas rocosas y charcos intermareales labrados por la fuerza constante del océano Atlántico sobre coladas de basalto.",
      p2: "La puerta de entrada al paraje es la <strong>Playa del Valle</strong>, una pequeña ensenada de unos 200 metros de longitud formada por callaos oscuros, grava y arena negra volcánica. Mientras que en la propia playa el baño en mar abierto resulta muy peligroso por las corrientes y la resaca, al caminar hacia las formaciones rocosas del norte aparecen decenas de piscinas naturales resguardadas del oleaje durante la bajamar.",
      p3: "El nombre de <em>Aguas Verdes</em> describe con precisión el fenómeno óptico que sorprende al viajero: cuando la marea desciende, el agua oceánica retenida en las cubetas de basalto negro refleja la luz solar sobre fondos minerales claros y microalgas fotosintéticas, desplegando una gama de verdes jade, esmeraldas y turquesas que contrasta con la espuma blanca del rompiente exterior.",
      p4: "Todo este tramo litoral pertenece al <strong>Parque Rural de Betancuria</strong>, corazón del célebre <em>Complejo Basal</em> de Fuerteventura. Aquí afloran antiguos fondos oceánicos levantados tectónicamente, rocas plutónicas y diques basálticos verticales de millones de años de antigüedad, convirtiendo cada paseo por la costa en una lección viva de historia geológica del archipiélago canario.",
      highlights: [
        {
          title: "Playa del Valle y los Charcos",
          description:
            "La ensenada de cantos rodados marca el final del camino en vehículo; desde su extremo derecho (norte) nace la senda costera hacia las pozas más tranquilas.",
        },
        {
          title: "Complejo Basal de Betancuria",
          description:
            "Diques volcánicos verticales y basaltos erosionados testimonian las etapas más primitivas de la formación de Fuerteventura, la isla más antigua de Canarias.",
        },
        {
          title: "Reserva Starlight de la UNESCO",
          description:
            "La ausencia casi total de contaminación lumínica convierte esta franja occidental en un enclave privilegiado para contemplar el atardecer y el cielo estrellado.",
        },
      ],
    },
    info: {
      eyebrow: "Planificación Práctica",
      title: "Mareas, Seguridad y Consejos Esenciales",
      subtitle:
        "Aguas Verdes es un espacio costero virgen sin vigilancia. Conocer el ritmo del océano antes de salir es imprescindible para disfrutar de una visita segura.",
      cards: [
        {
          title: "Regla de Oro: La Bajamar",
          description:
            "Visita los charcos únicamente con marea baja. Lo ideal es llegar entre 90 minutos antes y una hora después del pico de bajamar, comprobando siempre la tabla de mareas de Puerto del Rosario y que el oleaje previsto no supere 1,5 metros. En pleamar las olas cubren las rocas por completo.",
          warning: "Imprescindible consultar mareas",
        },
        {
          title: "Calzado para Roca Basáltica",
          description:
            "El acceso discurre sobre lava solidificada muy rugosa, aristas cortantes y piedras húmedas con verdín resbaladizo. Utiliza zapatillas de senderismo con buen agarre para el sendero y escarpines o cangrejeras cerradas para entrar al agua; evita por completo las chanclas.",
          warning: "Zapatillas y escarpines",
        },
        {
          title: "Vigilancia del Oleaje y Familias",
          description:
            "Incluso en días serenos pueden llegar series de olas mayores (golpes de mar) que saltan las barreras exteriores. No des nunca la espalda al océano ni te asomes al borde húmedo del acantilado. No es apto para bebés o niños pequeños; con niños mayores, elige solo las pozas interiores más resguardadas.",
          warning: "Atención a golpes de mar",
        },
        {
          title: "Mejor Época y Temperatura",
          description:
            "Aunque el clima es templado todo el año, septiembre y octubre (las «calmas de otoño») ofrecen menos viento alisio y el agua más cálida (22–24 °C). En verano sopla brisa fresca constante, y en invierno (agua a 19–20 °C) el mar de fondo suele obligar a admirar los charcos sin bañarse.",
          warning: "Óptimo en septiembre y octubre",
        },
        {
          title: "Sin Servicios: Qué Llevar",
          description:
            "En Playa del Valle no existen socorristas, duchas, aseos, papeleras, sombra natural ni chiringuitos, y la cobertura móvil es intermitente bajo los acantilados. Lleva al menos 1,5 litros de agua por persona, algo de comida, gorra, cortavientos ligero y protector solar biodegradable.",
          warning: "Costa 100 % virgen sin servicios",
        },
        {
          title: "Atardeceres y Fotografía",
          description:
            "Orientada directamente al oeste, la costa regala puestas de sol memorables reflejadas como espejos en las pozas en calma. Un objetivo gran angular resalta el contraste del basalto negro con el agua esmeralda; protege tu cámara del salitre y regresa al sendero antes de que anochezca.",
          warning: "Retirarse de las rocas antes del ocaso",
        },
      ],
    },
    nature: {
      eyebrow: "Biodiversidad y Ecoturismo",
      title: "Vida entre Mareas y Respeto al Entorno",
      subtitle:
        "Cada charco funciona como un pequeño acuario natural renovado dos veces al día por el Atlántico. Conservar su equilibrio depende del comportamiento de quienes lo visitan.",
      marineTitle: "Fauna Marina Intermareal",
      marineText:
        "Al asomarte a las aguas transparentes descubrirás uno de los habitantes más emblemáticos del litoral canario: el cangrejo moro (Grapsus adscensionis), de intenso color rojizo o negruzco, que se desplaza con extraordinaria agilidad sobre el basalto mojado. En el interior de las pozas conviven pejeverdes, cabosos, lisas jóvenes, anémonas, erizos de mar ocultos en las grietas y moluscos adheridos a la roca como lapas y burgados. Si practicas snorkel en bajamar con el mar en calma, observa sin tocar ni remover las piedras.",
      coastalTitle: "Ardillas, Aves Marinas y Paisaje Protegido",
      coastalText:
        "En los muros y pedregales de acceso es habitual cruzarse con la ardilla moruna (Atlantoxerus getulus). Aunque se acercan con curiosidad, es fundamental no darles comida: se trata de una especie introducida y los alimentos procesados dañan su salud y alteran la fauna autóctona. En los cantiles del Parque Rural de Betancuria nidifican además aves marinas protegidas como la pardela cenicienta y rapaces como el guirre (alimoche canario).",
      ethicsTitle: "Código de Visita Responsable",
      ethicsItems: [
        "No alimentes a las ardillas morunas ni molestes a los cangrejos o peces de los charcos.",
        "No apiles piedras (mojones decorativos): alteran el microhábitat de reptiles e invertebrados y aceleran la erosión.",
        "Usa crema solar mineral o resistente al agua con antelación para no dejar película química en las pozas cerradas.",
        "Regresa con todos tus residuos, incluidas cáscaras de fruta y colillas, y respeta las pistas y cancelas ganaderas.",
      ],
    },
    map: {
      eyebrow: "Acceso y Ubicación",
      title: "Cómo Llegar a Aguas Verdes y Playa del Valle",
      subtitle:
        "El enclave se sitúa en la fachada occidental del municipio de Betancuria, accesible en vehículo particular combinando carretera panorámica y un tramo final rústico.",
      stepsTitle: "Ruta Paso a Paso",
      steps: [
        {
          title: "1. Carretera FV-30 hasta Llanos de la Concepción",
          description:
            "Desde Puerto del Rosario o el aeropuerto toma la FV-20 y enlaza con la FV-207 / FV-30 hacia el interior; si vienes del sur o de Betancuria, sigue la escénica FV-30 hasta alcanzar el pueblo de Llanos de la Concepción.",
        },
        {
          title: "2. Desvío hacia Playa del Valle / Aguas Verdes (~8 km)",
          description:
            "A la salida de Llanos de la Concepción (dirección Valle de Santa Inés), toma el desvío señalizado hacia el oeste por la vía local FV-320. El primer tramo está asfaltado y el acercamiento final junto a la costa pasa a pista de tierra y grava; conduce despacio y aparca en las explanadas sin bloquear accesos.",
        },
        {
          title: "3. Sendero costero hacia la derecha (5–10 minutos)",
          description:
            "Al llegar frente a los callaos de Playa del Valle, mira al océano y camina hacia la derecha (norte) siguiendo las veredas sobre las rocas. En pocos minutos hallarás las primeras piscinas; cuanto más avances hacia el norte, mayor tranquilidad encontrarás.",
        },
      ],
      distancesTitle: "Tiempos Orientativos en Coche",
      distances: [
        { from: "Betancuria (casco histórico)", time: "~15 min (10 km)", route: "Vía FV-30 norte" },
        { from: "Puerto del Rosario / Aeropuerto", time: "~35–40 min (30 km)", route: "Vía FV-20 y FV-207" },
        { from: "Caleta de Fuste", time: "~40 min (35 km)", route: "Vía FV-20 hacia Llanos" },
        { from: "Corralejo / El Cotillo", time: "~50–55 min (48 km)", route: "Vía FV-10 / La Oliva / FV-207" },
        { from: "Costa Calma / Morro Jable", time: "~65–90 min (70–95 km)", route: "Vía FV-2, Pájara y FV-30" },
      ],
      municipality: "Municipio y Espacio",
      municipalityValue: "Betancuria · Parque Rural",
      coordinates: "Coordenadas GPS",
      coordinatesValue: "28.4862° N, 14.0948° O",
      roadType: "Acceso final y parking",
      roadTypeValue: "Tramo final de tierra · Parking libre",
    },
    surroundings: {
      eyebrow: "Ruta por el Oeste",
      title: "Qué Ver Cerca para Completar la Excursión",
      subtitle:
        "Aprovecha las horas en que sube la marea para recorrer el interior montañoso de Betancuria, uno de los territorios con mayor riqueza histórica y paisajística de Fuerteventura.",
      places: [
        {
          name: "Villa Histórica de Betancuria",
          distance: "A 15 minutos en coche",
          description:
            "Fundada en 1404 como primera capital de Canarias, cautiva con sus calles empedradas encaladas, la iglesia de Santa María, el Museo Arqueológico y restaurantes tradicionales donde degustar queso majorero y cabrito.",
        },
        {
          name: "Miradores de Morro Velosa y Guise y Ayose",
          distance: "A 12 minutos en coche",
          description:
            "Balcones panorámicos sobre el macizo de Betancuria y las llanuras del norte de la isla, presididos por las imponentes esculturas de bronce de los antiguos reyes mahos de Fuerteventura.",
        },
        {
          name: "Vega de Río Palmas y Barranco de las Peñitas",
          distance: "A 20 minutos en coche",
          description:
            "Un sorprendente oasis de palmeras canarias y rocas plutónicas pulidas que conduce a pie hasta la diminuta ermita de piedra de la Virgen de la Peña, patrona de la isla.",
        },
        {
          name: "Puertito de los Molinos y Cuevas de Ajuy",
          distance: "A 25–35 minutos en coche",
          description:
            "Hacia el norte aguarda el pintoresco caserío marinero de Los Molinos; hacia el sur, el Monumento Natural de Ajuy sorprende con su playa de arena negra y colosales cuevas marinas.",
        },
      ],
      stayNote: {
        title: "Dormir junto a la costa oeste",
        beforeLink:
          "A diferencia de los núcleos turísticos del este, junto a Playa del Valle no hay hoteles ni ocio nocturno, sino únicamente un pequeño y tranquilo enclave residencial integrado en el paisaje rural. Quienes deseen despertar cerca del mar para aprovechar las bajamares tempranas o contemplar el cielo nocturno sin prisas pueden consultar algunos ",
        linkText: "alojamientos en Aguas Verdes",
        afterLink:
          " como punto de partida sosegado para explorar Betancuria y el litoral occidental.",
      },
    },
    faq: {
      eyebrow: "Dudas Habituales",
      title: "Preguntas Frecuentes sobre Aguas Verdes",
      subtitle:
        "Respuestas claras y objetivas a las consultas más comunes al planificar la visita a los charcos naturales.",
      items: [
        {
          question: "¿Cuál es la mejor hora para visitar las Piscinas Naturales de Aguas Verdes?",
          answer:
            "Siempre coincidiendo con la marea baja (bajamar) y en días de poco oleaje. Conviene llegar entre hora y media y dos horas antes del punto más bajo de la marea para disfrutar de las pozas aisladas del mar abierto y retirarse en cuanto la marea comience a subir con fuerza.",
        },
        {
          question: "¿Qué profundidad tienen los charcos y se puede hacer snorkel?",
          answer:
            "La profundidad varía según cada poza: muchas cubren apenas entre el tobillo y la cintura —ideales para refrescarse y relajarse—, mientras que algunas cubetas amplias alcanzan entre 1,5 y 2 metros. En estas últimas es posible practicar snorkel en días muy calmados y estrictamente en bajamar, vigilando siempre el oleaje exterior.",
        },
        {
          question: "¿Se puede llegar con un coche de alquiler normal?",
          answer:
            "Sí, la mayoría de visitantes llega en turismo convencional conduciendo despacio y con precaución en el tramo final sin asfaltar próximo a Playa del Valle. No obstante, un vehículo con algo más de altura resulta más cómodo, y conviene revisar las condiciones de tu contrato de alquiler respecto a pistas de tierra.",
        },
        {
          question: "¿Es recomendable ir a Aguas Verdes con niños?",
          answer:
            "No es una zona de baño infantil convencional ni recomendable para niños muy pequeños o carritos de bebé debido a la roca volcánica cortante, la ausencia de socorristas y la fuerza del Atlántico. Con niños mayores acostumbrados a caminar por roca, debe visitarse únicamente en plena bajamar, con escarpines y eligiendo las pozas más interiores.",
        },
        {
          question: "¿Se puede nadar en la propia Playa del Valle?",
          answer:
            "Se desaconseja firmemente bañarse en mar abierto en Playa del Valle por sus intensas corrientes de retorno y el fuerte rompiente sobre los cantos rodados. El baño seguro se limita exclusivamente a las piscinas naturales resguardadas entre las rocas del norte durante la marea baja.",
        },
        {
          question: "¿Hay restaurantes, baños o cobertura móvil en las piscinas?",
          answer:
            "No hay ningún servicio en la costa: ni aseos, duchas, papeleras, socorristas ni bares, y la señal telefónica puede perderse junto al acantilado. Las cafeterías, restaurantes y tiendas más cercanas se encuentran en Llanos de la Concepción, Valle de Santa Inés y Betancuria, a unos 10–15 minutos en coche.",
        },
        {
          question: "¿Cuánto se tarda caminando desde el aparcamiento hasta los charcos?",
          answer:
            "Las primeras pozas accesibles se alcanzan en apenas 5 a 10 minutos a pie hacia la derecha (norte) de Playa del Valle. Como el litoral rocoso se prolonga unos 6 kilómetros, puedes seguir caminando por los senderos costeros si buscas charcos más solitarios.",
        },
        {
          question: "¿Hay que pagar entrada o reservar para visitar Aguas Verdes?",
          answer:
            "No. El acceso a Playa del Valle y a las piscinas naturales de Aguas Verdes es completamente público, libre y gratuito durante todo el año, aunque por seguridad solo debe recorrerse con luz diurna y marea baja.",
        },
      ],
    },
    footer: {
      disclaimer:
        "Esta es una guía turística independiente publicada por My Fuerta Ltd. para promover el conocimiento objetivo y el disfrute responsable del entorno natural. No mantiene afiliación oficial con la Comunidad de Propietarios local ni con ninguna administración pública.",
      copyright: "© 2026 My Fuerta Ltd. Todos los derechos reservados.",
    },
  },
  en: {
    seo: {
      title: "Aguas Verdes Natural Pools, Fuerteventura | Complete Visitor & Tide Guide",
      description:
        "Comprehensive guide to the Natural Pools of Aguas Verdes (Playa del Valle, Betancuria) on Fuerteventura's west coast: 6 km of volcanic rock pools, low-tide safety, directions, wildlife, and nearby sights.",
      keywords:
        "Aguas Verdes natural pools, Aguas Verdes Fuerteventura, Playa del Valle Betancuria, Charco de los Peñascos, Fuerteventura rock pools, Aguas Verdes tides, how to get to Aguas Verdes, west coast Fuerteventura",
      ogLocale: "en_GB",
    },
    header: {
      logo: "Aguas Verdes",
      nav: {
        overview: "Overview",
        safety: "Tides & Safety",
        nature: "Wildlife & Geology",
        access: "How to Get There",
        surroundings: "Nearby",
        faq: "FAQ",
      },
    },
    hero: {
      eyebrow: "Betancuria Rural Park · Wild West Coast of Fuerteventura",
      title: "Aguas Verdes Natural Pools",
      subtitle:
        "Six kilometers of emerald volcanic tidal pools sculpted by the Atlantic Ocean beside Playa del Valle",
      scroll: "Explore the guide",
      altImage:
        "Volcanic natural rock pools of Aguas Verdes and Charco de los Peñascos on the west coast of Fuerteventura at low tide",
      stats: [
        { label: "Coastal stretch", value: "~6 km of rock pools" },
        { label: "Location", value: "Playa del Valle, Betancuria" },
        { label: "Safe window", value: "Low tide only" },
        { label: "Setting", value: "Free & unspoiled nature" },
      ],
    },
    intro: {
      eyebrow: "Natural & Geological Heritage",
      title: "Where the Atlantic carves the oldest volcanic rock in the Canary Islands",
      lead: "Far from the sweeping golden resort beaches of the east and south, Fuerteventura's rugged western coastline preserves an untamed world of dark cliffs, ocean silence, and crystal-clear tidal lagoons.",
      p1: "Set within the historic municipality of Betancuria, the <strong>Natural Pools of Aguas Verdes</strong> —also known locally as <em>Charco de los Peñascos</em>— form an extraordinary six-kilometer chain of rocky coves and intertidal basins (<em>charcos</em>) carved over millennia by relentless Atlantic swells crashing against dark basalt lava.",
      p2: "Your starting point on the coast is <strong>Playa del Valle</strong>, a dramatic ~200-meter cove of dark volcanic pebbles (<em>callaos</em>), gravel, and black sand. While swimming directly in the open sea off the beach is hazardous due to powerful undertows and heavy shorebreak, walking northward onto the rocky headland reveals dozens of sheltered saltwater pools cut off from the waves at low tide.",
      p3: "The name <em>Aguas Verdes</em> (\"Green Waters\") captures the vivid optical contrast that greets visitors: as the tide recedes, clear ocean water trapped in black basalt hollows reflects Canary sunlight across mineral-rich rock and photosynthetic microalgae, shifting from deep emerald and jade to glowing turquoise just meters from white Atlantic surf.",
      p4: "This entire shoreline lies inside the protected <strong>Betancuria Rural Park</strong> (<em>Parque Rural de Betancuria</em>), home to Fuerteventura's celebrated <em>Basal Complex</em>. Here, uplifted ancient ocean floor, plutonic rock, and vertical basaltic dykes millions of years old are exposed to the open air, making a coastal walk a journey into the earliest geological chapter of the Canary archipelago.",
      highlights: [
        {
          title: "Playa del Valle & the Charcos",
          description:
            "The pebble cove marks where vehicle access ends; heading right (north) along the rocky shoreline leads within minutes to the calmest natural pools.",
        },
        {
          title: "Betancuria Basal Complex",
          description:
            "Vertical volcanic dykes and wave-sculpted basalt showcase the primordial foundations of Fuerteventura, the oldest island in the Canary chain.",
        },
        {
          title: "UNESCO Starlight Reserve",
          description:
            "Virtually zero light pollution makes this west-facing coast a remarkable spot for golden Atlantic sunsets and unspoiled night-sky stargazing.",
        },
      ],
    },
    info: {
      eyebrow: "Practical Planning",
      title: "Tides, Safety & Essential Visitor Advice",
      subtitle:
        "Aguas Verdes is a wild, unlifeguarded Atlantic coastline. Understanding the rhythm of the tides and swell before you set out is essential for a safe visit.",
      cards: [
        {
          title: "Golden Rule: Visit at Low Tide",
          description:
            "Only enter the pools around low tide (bajamar). Aim to arrive 90 minutes before peak low tide and head back within an hour after it turns, checking Puerto del Rosario / Fuerteventura tide tables and ensuring forecast wave height stays below 1.5 meters. At high tide, heavy surf submerges the rocks.",
          warning: "Always check tide tables first",
        },
        {
          title: "Footwear for Sharp Basalt",
          description:
            "Reaching the pools requires walking and light scrambling across porous, jagged lava rock and wet stones coated in slippery marine algae. Wear sturdy trainers or hiking sandals for the coastal path and closed neoprene water shoes (reef shoes) to step into the pools—never flip-flops.",
          warning: "Hiking shoes & water shoes",
        },
        {
          title: "Atlantic Swell & Family Safety",
          description:
            "Even on calm days, sudden larger set waves (sneaker waves) can surge over outer rock barriers without warning. Never turn your back on the open ocean or stand on wet outer ledges. The terrain is unsuitable for toddlers; older children should stick strictly to inner pools at dead-low tide.",
          warning: "Watch for sudden set waves",
        },
        {
          title: "Best Season, Wind & Water Temp",
          description:
            "Fuerteventura is mild year-round, with September and October offering the lightest trade winds and warmest ocean temperatures (22–24 °C / 72–75 °F). Summer brings steady north-easterly breezes, while winter (water 19–20 °C) frequently brings heavy Atlantic groundswells best admired from safe high trails.",
          warning: "Ideal in September & October",
        },
        {
          title: "Zero Facilities: What to Pack",
          description:
            "There are no lifeguards, toilets, showers, bins, natural shade, or beach bars at Playa del Valle, and mobile reception drops beneath the cliffs. Pack at least 1.5 L of water per person, snacks, a sun hat, a light windbreaker, and reef-friendly sunscreen, carrying all litter back out.",
          warning: "100% unspoiled — pack supplies",
        },
        {
          title: "Sunsets & Landscape Photography",
          description:
            "Facing due west into the open Atlantic, golden hour turns the wet black basalt and glassy tidal lagoons into natural mirrors. A wide-angle lens captures the chain of emerald pools beautifully; shield lenses from salt spray and step off the coastal rocks before dusk.",
          warning: "Leave rocky ledges before dark",
        },
      ],
    },
    nature: {
      eyebrow: "Biodiversity & Ecotourism",
      title: "Intertidal Wildlife & Responsible Visiting",
      subtitle:
        "Every rock pool acts as a miniature marine sanctuary refreshed twice daily by the Atlantic. Protecting its fragile balance depends on mindful visitors.",
      marineTitle: "Intertidal Marine Life",
      marineText:
        "Peer into the clear pools and across the splash zone to spot one of the Canary coast's signature creatures: the red rock crab (Grapsus adscensionis, known locally as the cangrejo moro), darting across wet black stone with striking crimson and dark shells. Beneath the surface live ornate wrasse (pejeverdes), rockpool blennies, juvenile mullet, sea anemones, sea urchins tucked into crevices, and clinging limpets and periwinkles. If snorkeling on a calm low tide, observe quietly without touching wildlife or overturning stones.",
      coastalTitle: "Ground Squirrels, Seabirds & Protected Cliffs",
      coastalText:
        "Along the dry stone walls and coastal paths you will often meet inquisitive Barbary ground squirrels (Atlantoxerus getulus). Although accustomed to people, please do not feed them: they are an introduced species, and human food harms their health while disrupting native island ecology. Overhead, the cliffs of Betancuria Rural Park provide vital nesting habitat for protected seabirds such as Cory's shearwater and the endangered Canarian Egyptian vulture (guirre).",
      ethicsTitle: "Leave No Trace Guidelines",
      ethicsItems: [
        "Never feed Barbary ground squirrels or disturb crabs, mollusks, and fish inside the pools.",
        "Do not build decorative stone stacks (cairns): moving rocks destroys lizard and invertebrate microhabitats and speeds up coastal erosion.",
        "Apply mineral or water-resistant sunscreen well before swimming so chemical residues do not cloud enclosed tidal pools.",
        "Take every piece of trash home—including fruit peels—and respect local farm tracks and closed livestock gates.",
      ],
    },
    map: {
      eyebrow: "Directions & Access",
      title: "How to Get to Aguas Verdes & Playa del Valle",
      subtitle:
        "Located on the western seaboard of Betancuria, Aguas Verdes is reached by car via scenic inland highways followed by a short rural coastal approach.",
      stepsTitle: "Step-by-Step Route",
      steps: [
        {
          title: "1. Follow the FV-30 to Llanos de la Concepción",
          description:
            "From Puerto del Rosario or the airport, take the FV-20 inland and join the FV-207 / FV-30; if driving up from Betancuria or the south, follow the scenic mountain FV-30 north to the village of Llanos de la Concepción.",
        },
        {
          title: "2. Turn West Toward Playa del Valle / Aguas Verdes (~8 km)",
          description:
            "Just outside Llanos de la Concepción (heading toward Valle de Santa Inés), follow the signpost west onto local road FV-320. The road is paved along the valley approach before turning into an unpaved dirt and gravel track near the coast; drive slowly and use informal gravel pull-offs without blocking gates.",
        },
        {
          title: "3. Walk Right (North) Along the Coast (5–10 min)",
          description:
            "Once parked near the pebble cove of Playa del Valle, face the ocean and follow the coastal path to the right (north) over the volcanic rocks. The first accessible pools appear within minutes; walking further north along the 6 km coast reveals quieter, secluded basins.",
        },
      ],
      distancesTitle: "Approximate Driving Times",
      distances: [
        { from: "Betancuria (historic village)", time: "~15 min (10 km)", route: "Via FV-30 north" },
        { from: "Puerto del Rosario / Airport (FUE)", time: "~35–40 min (30 km)", route: "Via FV-20 & FV-207" },
        { from: "Caleta de Fuste", time: "~40 min (35 km)", route: "Via FV-20 toward Llanos" },
        { from: "Corralejo / El Cotillo", time: "~50–55 min (48 km)", route: "Via FV-10 / La Oliva / FV-207" },
        { from: "Costa Calma / Morro Jable", time: "~65–90 min (70–95 km)", route: "Via FV-2, Pájara & FV-30" },
      ],
      municipality: "Municipality & Park",
      municipalityValue: "Betancuria · Rural Park",
      coordinates: "GPS Coordinates",
      coordinatesValue: "28.4862° N, 14.0948° W",
      roadType: "Final stretch & parking",
      roadTypeValue: "Unpaved coastal end · Free pull-offs",
    },
    surroundings: {
      eyebrow: "West-Coast Itinerary",
      title: "Nearby Sights to Combine With Your Visit",
      subtitle:
        "Pair a low-tide morning or afternoon at the pools with the historic villages, viewpoints, and ravines of inland Betancuria once the tide begins to rise.",
      places: [
        {
          name: "Historic Village of Betancuria",
          distance: "15 minutes by car",
          description:
            "Founded in 1404 as the first capital of the Canary Islands, Betancuria charms visitors with cobbled whitewashed lanes, the Church of Santa María, an Archaeological Museum, and traditional restaurants serving Majorero goat cheese.",
        },
        {
          name: "Morro Velosa & Guise y Ayose Viewpoints",
          distance: "12 minutes by car",
          description:
            "Sweeping mountain ridge lookouts over the Betancuria massif and northern plains, guarded by monumental bronze statues of Fuerteventura's ancient indigenous kings.",
        },
        {
          name: "Vega de Río Palmas & Las Peñitas Gorge",
          distance: "20 minutes by car",
          description:
            "A lush ravine of Canary Island date palms and sculpted syenite granite boulders leading on foot to the tiny stone chapel of Virgen de la Peña, patron saint of Fuerteventura.",
        },
        {
          name: "Puertito de los Molinos & Ajuy Sea Caves",
          distance: "25–35 minutes by car",
          description:
            "Northward lies the sleepy coastal hamlet of Los Molinos; to the south, the Natural Monument of Ajuy features a striking black-sand beach and vast sea caves carved into ancient rock strata.",
        },
      ],
      stayNote: {
        title: "Staying overnight on the west coast",
        beforeLink:
          "Unlike the resort towns of the east coast, Playa del Valle has no hotels, shops, or nightlife—only a quiet low-rise residential enclave tucked beside the rural park. Travelers hoping to catch early-morning low tides in solitude or enjoy the Starlight night skies without driving back over the hills can browse ",
        linkText: "local stays in Aguas Verdes",
        afterLink:
          " as a peaceful base for exploring Betancuria and the western coastline.",
      },
    },
    faq: {
      eyebrow: "Visitor Questions",
      title: "Frequently Asked Questions About Aguas Verdes",
      subtitle:
        "Clear, practical answers to the most common questions travelers ask before heading to Fuerteventura's west-coast rock pools.",
      items: [
        {
          question: "When is the best time to visit the Aguas Verdes natural pools?",
          answer:
            "Always visit around low tide on days with calm Atlantic swell. Arriving 90 minutes to two hours before dead-low tide gives you the safest, calmest window while the outer basalt reefs block the waves; leave the rocks once the incoming tide begins refilling the basins.",
        },
        {
          question: "How deep are the pools, and can you swim or snorkel in them?",
          answer:
            "Depth varies across dozens of pools: many are ankle- to waist-deep for wading and relaxing, while larger central basins reach 1.5 to 2 meters (5–6.5 ft). Snorkeling is rewarding in those deeper pools during dead-low tide on calm days, provided you keep watch on outer ocean conditions.",
        },
        {
          question: "Can you get to Aguas Verdes in a standard rental car?",
          answer:
            "Yes, most visitors arrive in a regular compact car by driving slowly and carefully over the final unpaved gravel stretch near Playa del Valle. Higher ground clearance adds comfort, and you should always check your rental car insurance policy regarding unpaved coastal tracks.",
        },
        {
          question: "Are the Aguas Verdes pools suitable for children?",
          answer:
            "It is not a conventional family beach and is unsuitable for toddlers or strollers due to sharp volcanic rock, no lifeguards, and powerful Atlantic surf nearby. Older, sure-footed children can enjoy the well-sheltered inner pools strictly at low tide with water shoes and close adult supervision.",
        },
        {
          question: "Can you swim at Playa del Valle beach itself?",
          answer:
            "Swimming in the open ocean at Playa del Valle is strongly discouraged because of fierce rip currents, steep shorebreak, and shifting cobbles. Safe bathing is limited strictly to the sheltered volcanic rock pools to the north of the beach at low tide.",
        },
        {
          question: "Are there restaurants, toilets, or mobile signal at the pools?",
          answer:
            "No—there are zero facilities on this protected coast (no toilets, showers, lifeguards, bins, or cafés), and phone coverage can be patchy below the cliffs. The nearest cafés and restaurants are 10–15 minutes inland in Llanos de la Concepción, Valle de Santa Inés, and Betancuria.",
        },
        {
          question: "How far is the walk from the parking area to the natural pools?",
          answer:
            "The closest pools are a 5- to 10-minute walk to the right (north) of Playa del Valle along coastal trails and volcanic rock ledges. Because the pool-dotted shoreline extends for roughly 6 kilometers, keen walkers can continue further north to find quieter spots.",
        },
        {
          question: "Is there an entrance fee or booking required to visit Aguas Verdes?",
          answer:
            "No. Access to Playa del Valle and the natural pools of Aguas Verdes is completely free and open year-round, though visits should strictly take place in daylight hours around low tide.",
        },
      ],
    },
    footer: {
      disclaimer:
        "This is an independent tourist guide published by My Fuerta Ltd. to share objective information and encourage responsible enjoyment of the natural environment. It has no official affiliation with the local Homeowners Association or any public authority.",
      copyright: "© 2026 My Fuerta Ltd. All rights reserved.",
    },
  },
  de: {
    seo: {
      title: "Naturpools Aguas Verdes, Fuerteventura | Kompletter Guide, Ebbe & Anfahrt",
      description:
        "Umfassender Reiseführer zu den Naturpools von Aguas Verdes (Playa del Valle, Betancuria) an Fuerteventuras Westküste: 6 km Vulkan-Felsenbecken, Gezeiten, Sicherheit, Anfahrt, Tierwelt und Ausflugsziele.",
      keywords:
        "Aguas Verdes Fuerteventura, Naturpools Aguas Verdes, Piscinas Naturales Aguas Verdes, Playa del Valle Betancuria, Charco de los Peñascos, Felsenpools Fuerteventura Ebbe, Westküste Fuerteventura Geheimtipp",
      ogLocale: "de_DE",
    },
    header: {
      logo: "Aguas Verdes",
      nav: {
        overview: "Überblick",
        safety: "Gezeiten & Sicherheit",
        nature: "Natur & Geologie",
        access: "Anfahrt",
        surroundings: "Umgebung",
        faq: "FAQ",
      },
    },
    hero: {
      eyebrow: "Naturpark Betancuria · Wilde Westküste Fuerteventuras",
      title: "Naturpools von Aguas Verdes",
      subtitle:
        "Sechs Kilometer smaragdgrüne vulkanische Felsenbecken, vom Atlantik geformt nahe der Playa del Valle",
      scroll: "Guide entdecken",
      altImage:
        "Vulkanische Naturpools von Aguas Verdes und Charco de los Peñascos an der Westküste von Fuerteventura bei Ebbe",
      stats: [
        { label: "Küstenabschnitt", value: "~6 km Felsenbecken" },
        { label: "Lage", value: "Playa del Valle, Betancuria" },
        { label: "Sichere Badezeit", value: "Nur bei Ebbe" },
        { label: "Charakter", value: "Unberührt & kostenfrei" },
      ],
    },
    intro: {
      eyebrow: "Natur- und Geologieerbe",
      title: "Wo der Atlantik das älteste Vulkangestein der Kanaren formt",
      lead: "Fernab der endlosen hellen Sandstrände im Osten und Süden bewahrt Fuerteventuras raue Westküste eine ursprüngliche Landschaft aus dunklen Klippen, Meeresstille und glasklaren Gezeitenbecken.",
      p1: "In der historischen Gemeinde Betancuria erstrecken sich die <strong>Naturpools von Aguas Verdes</strong> —lokal auch als <em>Charco de los Peñascos</em> bekannt—: eine über sechs Kilometer lange Kette felsiger Buchten und natürlicher Gezeitenbecken (<em>Charcos</em>), die der Atlantik über Jahrtausende in dunkle Basaltlava geschliffen hat.",
      p2: "Ausgangspunkt an der Küste ist die <strong>Playa del Valle</strong>, eine rund 200 Meter lange Bucht aus dunklen Geröllsteinen (<em>Callaos</em>), Kies und schwarzem Vulkansand. Während das Schwimmen im offenen Meer direkt am Strand wegen starker Unterströmungen gefährlich ist, eröffnen sich beim Gang über die Felsen Richtung Norden dutzende geschützte Naturbecken bei Ebbe.",
      p3: "Der Name <em>Aguas Verdes</em> („Grüne Wasser“) beschreibt das faszinierende Farbenspiel vor Ort: Zieht sich die Flut zurück, bricht sich das Sonnenlicht im klaren Atlantikwasser über dunklem Basalt, mineralreichem Gestein und feinen Mikroalgen in intensivem Smaragdgrün, Jade und Türkis – nur wenige Meter neben der weißen Brandung.",
      p4: "Der gesamte Küstenstreifen liegt im geschützten <strong>Landschaftspark Betancuria</strong> (<em>Parque Rural de Betancuria</em>), dem geologischen Herzen des sogenannten <em>Basalkomplexes</em> von Fuerteventura. Hier treten Millionen Jahre alter gehobener Ozeanboden, Tiefengesteine und vertikale Basaltgänge zutage und machen jede Küstenwanderung zu einer Reise in die Entstehungsgeschichte der Kanaren.",
      highlights: [
        {
          title: "Playa del Valle & die Charcos",
          description:
            "An der Kiesbucht endet die Zufahrt; wendet man sich mit Blick aufs Meer nach rechts (Norden), erreicht man über Küstenpfade rasch die geschützten Becken.",
        },
        {
          title: "Basalkomplex von Betancuria",
          description:
            "Steile vulkanische Gesteinsgänge und erodierter Basalt zeigen das älteste geologische Fundament Fuerteventuras und des gesamten kanarischen Archipels.",
        },
        {
          title: "UNESCO-Starlight-Reservat",
          description:
            "Dank minimaler Lichtverschmutzung zählt dieser Westküstenabschnitt zu den eindrucksvollsten Orten der Insel für Sonnenuntergänge und Sternenhimmel.",
        },
      ],
    },
    info: {
      eyebrow: "Praktische Planung",
      title: "Gezeiten, Sicherheit & Wichtige Tipps",
      subtitle:
        "Aguas Verdes ist eine unbewachte Naturküste am offenen Atlantik. Wer Gezeiten und Wellengang vorab prüft, erlebt die Felsenpools sicher und entspannt.",
      cards: [
        {
          title: "Goldene Regel: Nur bei Ebbe",
          description:
            "Besuchen Sie die Becken ausschließlich rund um den Tiefststand der Ebbe (Bajamar) – idealerweise ab 90 Minuten davor bis maximal eine Stunde danach. Prüfen Sie vorab die Gezeitentabelle für Puerto del Rosario sowie die Wellenprognose (empfohlen unter 1,5 m). Bei Flut überspült die Brandung die Felsen.",
          warning: "Gezeitentabelle vorab prüfen",
        },
        {
          title: "Festes Schuhwerk für Basaltfelsen",
          description:
            "Der Weg führt über scharfkantiges, poröses Lavagestein und nasse, teils algenbewachsene Steine. Tragen Sie trittsichere Turn- oder Wanderschuhe für den Küstenpfad sowie geschlossene Badeschuhe (Neopren-/Wasserschuhe) für den Einstieg ins Wasser – niemals Flip-Flops.",
          warning: "Wanderschuhe & Wasserschuhe",
        },
        {
          title: "Atlantikbrandung & Familienhinweis",
          description:
            "Selbst an ruhigen Tagen können einzelne größere Wellensets unvermittelt über äußere Felsbarrieren schlagen. Drehen Sie dem offenen Meer nie den Rücken zu und meiden Sie nasse Außenkanten. Für Kleinkinder ungeeignet; ältere Kinder sollten nur bei tiefster Ebbe in inneren Becken baden.",
          warning: "Vorsicht vor überraschenden Wellen",
        },
        {
          title: "Beste Reisezeit & Wassertemperatur",
          description:
            "Das Klima ist ganzjährig mild, doch September und Oktober gelten mit schwächerem Passatwind und 22–24 °C warmem Wasser als ideale Monate. Im Sommer weht meist frischer Nordostpassat; im Winter (Wasser 19–20 °C) sorgt kräftige Dünung oft dafür, dass man die Küste nur vom sicheren Pfad bestaunt.",
          warning: "Ideal im September & Oktober",
        },
        {
          title: "Keine Infrastruktur: Packliste",
          description:
            "Vor Ort gibt es weder Rettungsschwimmer noch Toiletten, Duschen, Mülleimer, Schatten oder Strandbars, und der Mobilfunkempfang unter den Klippen ist lückenhaft. Nehmen Sie mindestens 1,5 Liter Wasser pro Person, Proviant, Sonnenschutz, Kopfbedeckung und eine leichte Windjacke mit.",
          warning: "100 % Natur ohne Service",
        },
        {
          title: "Sonnenuntergang & Fotografie",
          description:
            "Durch die exakte Westausrichtung verwandeln sich nasser schwarzer Basalt und spiegelglatte Gezeitenbecken zur goldenen Stunde in spektakuläre Fotomotive. Ein Weitwinkelobjektiv fängt die Weite perfekt ein; schützen Sie Ihre Kamera vor Gischt und verlassen Sie die Felsen vor Einbruch der Dunkelheit.",
          warning: "Felsen vor der Dämmerung verlassen",
        },
      ],
    },
    nature: {
      eyebrow: "Artenvielfalt & Ökotourismus",
      title: "Tierwelt der Gezeitenzone & Achtsamer Besuch",
      subtitle:
        "Jedes Felsenbecken bildet ein sensibles Miniatur-Ökosystem, das zweimal täglich vom Atlantik erneuert wird. Rücksichtsvolles Verhalten schützt diesen Lebensraum.",
      marineTitle: "Meeresleben in den Felsenbecken",
      marineText:
        "Auf den feuchten Basaltfelsen begegnet man überall der Roten Felsenkrabbe (Grapsus adscensionis, lokal Cangrejo moro), die sich flink zwischen Gischt und Felsspalten bewegt. Im glasklaren Wasser der Becken tummeln sich Meerpfauen (Pejeverdes), Schleimfische, junge Meeräschen, Seeanemonen, in Spalten verborgene Seeigel sowie Napf- und Strandschnecken. Beim Schnorcheln während ruhiger Ebbe gilt: nur beobachten, nichts berühren und keine Steine umdrehen.",
      coastalTitle: "Atlashörnchen, Seevögel & Küstenschutz",
      coastalText:
        "Entlang der Trockensteinmauern und Zustiegspfade zeigen sich häufig neugierige Atlashörnchen (Atlantoxerus getulus). Bitte füttern Sie die Tiere keinesfalls: Als eingeschleppte Art schadet menschliche Nahrung ihrer Gesundheit und stört das ökologische Gleichgewicht der Insel. In den Steilwänden des Naturparks Betancuria brüten zudem geschützte Arten wie der Gelbschnabel-Sturmtaucher und der kanarische Schmutzgeier (Guirre).",
      ethicsTitle: "Regeln für einen nachhaltigen Besuch",
      ethicsItems: [
        "Atlashörnchen nicht füttern und Krabben, Muscheln oder Fische in den Becken nicht stören.",
        "Keine Steinmännchen stapeln: Das Umsetzen von Steinen zerstört Kleinstlebensräume und beschleunigt die Küstenerosion.",
        "Mineralische oder wasserfeste Sonnencreme rechtzeitig vor dem Baden auftragen, um das Wasser der geschlossenen Pools sauber zu halten.",
        "Sämtlichen Müll – inklusive Obstschalen – wieder mitnehmen und landwirtschaftliche Wege sowie Weidetore respektieren.",
      ],
    },
    map: {
      eyebrow: "Anfahrt & Orientierung",
      title: "Anreise nach Aguas Verdes & Playa del Valle",
      subtitle:
        "Aguas Verdes liegt an der Westküste der Gemeinde Betancuria und ist mit dem Auto über gut ausgebaute Inselstraßen sowie einen kurzen unbefestigten Küstenabschnitt erreichbar.",
      stepsTitle: "Wegbeschreibung Schritt für Schritt",
      steps: [
        {
          title: "1. Über die FV-30 nach Llanos de la Concepción",
          description:
            "Von Puerto del Rosario oder dem Flughafen fahren Sie über die FV-20 auf die FV-207 / FV-30 ins Inselinnere; aus Richtung Betancuria oder Süden folgen Sie der Panoramastraße FV-30 nordwärts bis Llanos de la Concepción.",
        },
        {
          title: "2. Abzweig Richtung Playa del Valle / Aguas Verdes (~8 km)",
          description:
            "Am Ortsrand von Llanos de la Concepción (Richtung Valle de Santa Inés) biegen Sie beschildert nach Westen auf die Nebenstraße FV-320 ab. Nach einem asphaltierten Abschnitt geht die Strecke nahe der Küste in eine Erd- und Schotterpiste über; fahren Sie langsam und parken Sie auf den freien Buchten ohne Einfahrten zu blockieren.",
        },
        {
          title: "3. Küstenpfad nach rechts / Norden (5–10 Minuten)",
          description:
            "An der Kiesbucht Playa del Valle angekommen, blicken Sie aufs Meer und folgen dem Pfad über die Felsen nach rechts (Norden). Nach wenigen Gehminuten liegen die ersten Becken vor Ihnen; weiter nördlich wird es zunehmend einsamer.",
        },
      ],
      distancesTitle: "Ungefähre Fahrzeiten mit dem Auto",
      distances: [
        { from: "Betancuria (historischer Ortskern)", time: "~15 Min. (10 km)", route: "Über FV-30 Nord" },
        { from: "Puerto del Rosario / Flughafen (FUE)", time: "~35–40 Min. (30 km)", route: "Über FV-20 & FV-207" },
        { from: "Caleta de Fuste", time: "~40 Min. (35 km)", route: "Über FV-20 Richtung Llanos" },
        { from: "Corralejo / El Cotillo", time: "~50–55 Min. (48 km)", route: "Über FV-10 / La Oliva / FV-207" },
        { from: "Costa Calma / Morro Jable", time: "~65–90 Min. (70–95 km)", route: "Über FV-2, Pájara & FV-30" },
      ],
      municipality: "Gemeinde & Schutzgebiet",
      municipalityValue: "Betancuria · Naturpark",
      coordinates: "GPS-Koordinaten",
      coordinatesValue: "28.4862° N, 14.0948° W",
      roadType: "Letzter Abschnitt & Parken",
      roadTypeValue: "Kurze Schotterpiste · Freie Stellplätze",
    },
    surroundings: {
      eyebrow: "Ausflugsziele in der Nähe",
      title: "Sehenswertes rund um Aguas Verdes kombinieren",
      subtitle:
        "Wenn die Flut steigt, lohnt sich ein Abstecher in das geschichtsträchtige Bergland von Betancuria mit seinen Aussichtspunkten, Oasentälern und Küstendörfern.",
      places: [
        {
          name: "Historische Inselhauptstadt Betancuria",
          distance: "15 Autominuten entfernt",
          description:
            "1404 als erste Hauptstadt der Kanaren gegründet, begeistert Betancuria mit weiß getünchten Gassen, der Kirche Santa María, dem Archäologischen Museum und traditionellen Restaurants mit Majorero-Ziegenkäse.",
        },
        {
          name: "Aussichtspunkte Morro Velosa & Guise y Ayose",
          distance: "12 Autominuten entfernt",
          description:
            "Weitreichende Panoramablicke über das Betancuria-Massiv und die Ebenen des Nordens, flankiert von den überlebensgroßen Bronzestatuen der beiden altkanarischen Könige.",
        },
        {
          name: "Vega de Río Palmas & Schlucht Las Peñitas",
          distance: "20 Autominuten entfernt",
          description:
            "Ein grünes Palmental mit glatt geschliffenen Syenit-Felswänden, durch das ein Wanderweg zur kleinen Steinkapelle der Schutzheiligen Virgen de la Peña führt.",
        },
        {
          name: "Puertito de los Molinos & Meereshöhlen von Ajuy",
          distance: "25–35 Autominuten entfernt",
          description:
            "Nördlich liegt der beschauliche Küstenweiler Los Molinos; weiter südlich beeindruckt das Naturdenkmal Ajuy mit schwarzem Lavastrand und gewaltigen begehbaren Meereshöhlen.",
        },
      ],
      stayNote: {
        title: "Ruhig übernachten an der Westküste",
        beforeLink:
          "Anders als in den Ferienorten der Ostküste gibt es an der Playa del Valle weder Hotels noch Geschäfte oder Nachtleben, sondern lediglich eine kleine, ruhige Wohnanlage am Rande des Naturparks. Wer frühe Niedrigwasserzeiten direkt am Meer erleben oder den Sternenhimmel ohne Rückfahrt über die Berge genießen möchte, findet ",
        linkText: "Unterkünfte in Aguas Verdes",
        afterLink:
          " als entspannten Ausgangspunkt für Betancuria und die wilde Westküste.",
      },
    },
    faq: {
      eyebrow: "Häufige Fragen",
      title: "FAQ zu den Naturpools von Aguas Verdes",
      subtitle:
        "Sachliche Antworten auf die wichtigsten Fragen zur Vorbereitung Ihres Ausflugs an die Westküste.",
      items: [
        {
          question: "Wann ist die beste Tageszeit für die Naturpools von Aguas Verdes?",
          answer:
            "Ausschließlich rund um den Tiefststand der Ebbe an Tagen mit ruhigem Seegang. Planen Sie Ihre Ankunft etwa 90 Minuten bis zwei Stunden vor Niedrigwasser ein, damit die äußeren Basaltriegel die Brandung zuverlässig abhalten, und verlassen Sie die Felsen rechtzeitig bei auflaufender Flut.",
        },
        {
          question: "Wie tief sind die Felsenbecken und kann man dort schnorcheln?",
          answer:
            "Die Tiefe variiert je nach Becken: Viele reichen vom Knöchel bis zur Hüfte und laden zum Entspannen ein, während größere zentrale Pools etwa 1,5 bis 2 Meter tief sind. Bei ruhiger See und Ebbe lässt sich dort gut schnorcheln – behalten Sie dabei jedoch stets den offenen Atlantik im Blick.",
        },
        {
          question: "Kommt man mit einem normalen Mietwagen nach Aguas Verdes?",
          answer:
            "Ja, die meisten Besucher erreichen den Küstenbereich mit einem normalen Pkw, indem sie auf dem letzten unbefestigten Schotterabschnitt vor der Playa del Valle langsam und umsichtig fahren. Etwas mehr Bodenfreiheit ist komfortabler; prüfen Sie zudem die Mietwagenbedingungen für unbefestigte Wege.",
        },
        {
          question: "Sind die Naturpools von Aguas Verdes für Kinder geeignet?",
          answer:
            "Es handelt sich um keinen klassischen Familienstrand und der Ort ist wegen scharfkantiger Lavafelsen, fehlender Badeaufsicht und starker Brandung nicht für Kleinkinder oder Kinderwagen geeignet. Ältere, trittsichere Kinder sollten nur bei tiefster Ebbe mit Wasserschuhen in geschützten Innenbecken baden.",
        },
        {
          question: "Kann man direkt am Strand Playa del Valle im Meer schwimmen?",
          answer:
            "Vom Baden im offenen Meer an der Playa del Valle wird wegen gefährlicher Unterströmungen und kräftigem Wellenschlag auf die Geröllsteine dringend abgeraten. Sicheres Baden beschränkt sich ausschließlich auf die geschützten Felsenpools nördlich des Strandes bei Ebbe.",
        },
        {
          question: "Gibt es Restaurants, Toiletten oder Handyempfang vor Ort?",
          answer:
            "Nein, der gesamte Küstenabschnitt ist vollkommen naturbelassen – ohne Toiletten, Duschen, Rettungsschwimmer, Mülleimer oder Gastronomie, und das Handynetz ist unterhalb der Klippen oft schwach. Cafés und Restaurants finden Sie in Llanos de la Concepción, Valle de Santa Inés und Betancuria (ca. 10–15 Autominuten).",
        },
        {
          question: "Wie weit ist der Fußweg vom Parkplatz zu den Pools?",
          answer:
            "Die ersten gut erreichbaren Becken liegen nur etwa 5 bis 10 Gehminuten rechts (nördlich) der Playa del Valle über Küstenpfade und Lavafelsen entfernt. Da sich die Felsküste rund 6 Kilometer erstreckt, finden Wanderer weiter nördlich besonders ruhige Buchten.",
        },
        {
          question: "Kostet der Zugang zu Aguas Verdes Eintritt?",
          answer:
            "Nein, der Zugang zur Playa del Valle und zu den Naturpools von Aguas Verdes ist ganzjährig frei und kostenlos. Aus Sicherheitsgründen sollte das Gelände jedoch ausschließlich bei Tageslicht und Niedrigwasser betreten werden.",
        },
      ],
    },
    footer: {
      disclaimer:
        "Dies ist ein unabhängiger Reiseführer, herausgegeben von My Fuerta Ltd. zur sachlichen Information und zum verantwortungsvollen Naturgenuss. Es besteht keine offizielle Verbindung zur örtlichen Eigentümergemeinschaft oder zu öffentlichen Verwaltungen.",
      copyright: "© 2026 My Fuerta Ltd. Alle Rechte vorbehalten.",
    },
  },
  pl: {
    seo: {
      title: "Naturalne Baseny Aguas Verdes, Fuerteventura | Przewodnik, Odpływ i Dojazd",
      description:
        "Kompletny przewodnik po naturalnych basenach Aguas Verdes (Playa del Valle, Betancuria) na zachodnim wybrzeżu Fuerteventury: 6 km wulkanicznych niecek, pływy, bezpieczeństwo, dojazd i okolica.",
      keywords:
        "Aguas Verdes Fuerteventura, naturalne baseny Aguas Verdes, Piscinas Naturales Aguas Verdes, Playa del Valle Betancuria, Charco de los Peñascos, baseny wulkaniczne Fuerteventura odpływ, zachodnie wybrzeże Fuerteventury",
      ogLocale: "pl_PL",
    },
    header: {
      logo: "Aguas Verdes",
      nav: {
        overview: "O miejscu",
        safety: "Pływy i Bezpieczeństwo",
        nature: "Przyroda i Geologia",
        access: "Jak Dojechać",
        surroundings: "Okolica",
        faq: "FAQ",
      },
    },
    hero: {
      eyebrow: "Park Krajobrazowy Betancuria · Dzikie Zachodnie Wybrzeże Fuerteventury",
      title: "Naturalne Baseny Aguas Verdes",
      subtitle:
        "Sześć kilometrów szmaragdowych niecek wulkanicznych wyrzeźbionych przez Atlantyk tuż obok Playa del Valle",
      scroll: "Poznaj przewodnik",
      altImage:
        "Wulkaniczne baseny naturalne Aguas Verdes i Charco de los Peñascos na zachodnim wybrzeżu Fuerteventury podczas odpływu",
      stats: [
        { label: "Długość wybrzeża", value: "~6 km niecek skalnych" },
        { label: "Lokalizacja", value: "Playa del Valle, Betancuria" },
        { label: "Bezpieczna pora", value: "Tylko podczas odpływu" },
        { label: "Charakter", value: "Dzika natura · wstęp wolny" },
      ],
    },
    intro: {
      eyebrow: "Dziedzictwo Przyrodnicze i Geologiczne",
      title: "Tam, gdzie Atlantyk rzeźbi najstarsze skały wulkaniczne Wysp Kanaryjskich",
      lead: "Z dala od szerokich, jasnych plaż kurortów wschodniego i południowego wybrzeża, zachodnia część Fuerteventury zachowuje surowy krajobraz czarnych klifów, ciszy i krystalicznie czystych lagun pływowych.",
      p1: "Na terenie historycznej gminy Betancuria rozciągają się <strong>Naturalne Baseny Aguas Verdes</strong> —znane lokalnie także jako <em>Charco de los Peñascos</em>—: liczący ponad sześć kilometrów ciąg skalistych zatoczek i niecek pływowych (<em>charcos</em>), wydrążonych przez tysiąclecia uderzeniami fal Atlantyku w zastygłej lawie bazaltowej.",
      p2: "Punktem wyjścia nad oceanem jest <strong>Playa del Valle</strong>, około 200-metrowa zatoka pokryta ciemnymi otoczakami (<em>callaos</em>), żwirem i czarnym piaskiem wulkanicznym. Kąpiel w otwartym oceanie bezpośrednio z plaży jest bardzo niebezpieczna z powodu silnych prądów wstecznych, natomiast spacer na północ po skałach odsłania podczas odpływu dziesiątki zacisznych basenów.",
      p3: "Nazwa <em>Aguas Verdes</em> („Zielone Wody”) oddaje niezwykłe zjawisko optyczne: gdy morze się cofa, uwięziona w czarnych bazaltowych zagłębieniach przejrzysta woda odbija kanaryjskie słońce od jasnych minerałów i mikroskopijnych glonów, mieniąc się odcieniami szmaragdu, jadeitu i turkusu tuż obok białej piany oceanicznego przyboju.",
      p4: "Cały ten odcinek wybrzeża leży w granicach chronionego <strong>Parku Krajobrazowego Betancuria</strong> (<em>Parque Rural de Betancuria</em>), będącego sercem tzw. <em>Kompleksu Bazalnego</em> Fuerteventury. Na powierzchni odsłaniają się tu wypiętrzone przed milionami lat dawne dno oceaniczne, skały głębinowe i pionowe dajki bazaltowe – najstarsze formacje geologiczne całego archipelagu.",
      highlights: [
        {
          title: "Playa del Valle i skalne charcos",
          description:
            "Kamienista zatoka kończy dojazd samochodem; kierując się twarzą do oceanu w prawo (na północ), w kilka minut dotrzesz ścieżką do pierwszych spokojnych niecek.",
        },
        {
          title: "Kompleks Bazalny Betancurii",
          description:
            "Pionowe żyły wulkaniczne i rzeźbiony falami bazalt ukazują najstarsze fundamenty Fuerteventury, najstarszej wyspy w archipelagu Wysp Kanaryjskich.",
        },
        {
          title: "Rezerwat Ciemnego Nieba Starlight",
          description:
            "Niemal całkowity brak sztucznego światła sprawia, że to zachodnie wybrzeże zachwyca złotymi zachodami słońca i rozgwieżdżonym nocnym niebem UNESCO.",
        },
      ],
    },
    info: {
      eyebrow: "Praktyczne Przygotowanie",
      title: "Pływy, Bezpieczeństwo i Najważniejsze Wskazówki",
      subtitle:
        "Aguas Verdes to dzikie, niestrzeżone wybrzeże otwartego Atlantyku. Sprawdzenie godzin odpływu i wysokości fal przed wyjazdem to podstawa bezpiecznej wizyty.",
      cards: [
        {
          title: "Złota Zasada: Tylko Odpływ",
          description:
            "Odwiedzaj baseny wyłącznie w porze niskiego stanu wody (bajamar) – najlepiej od 90 minut przed szczytem odpływu do godziny po nim. Zawsze sprawdź wcześniej tabelę pływów dla Puerto del Rosario oraz prognozę fal (zalecane poniżej 1,5 m). Podczas przypływu ocean całkowicie zalewa skały.",
          warning: "Koniecznie sprawdź tabelę pływów",
        },
        {
          title: "Obuwie na Ostry Bazalt",
          description:
            "Dojście prowadzi po porowatej, ostrej skale wulkanicznej oraz mokrych kamieniach pokrytych śliskimi glonami. Załóż pełne buty trekkingowe lub sportowe z dobrą podeszwą na ścieżkę oraz neoprenowe buty do wody do wchodzenia do niecek – nigdy nie wybieraj się w klapkach.",
          warning: "Buty sportowe i buty do wody",
        },
        {
          title: "Fale Atlantyku i Wizyta z Dziećmi",
          description:
            "Nawet w spokojny dzień większa fala może niespodziewanie przelać się przez zewnętrzny próg skalny. Nigdy nie odwracaj się plecami do otwartego oceanu i nie podchodź do mokrych krawędzi klifu. Miejsce nie nadaje się dla małych dzieci; starsze dzieci mogą korzystać wyłącznie z wewnętrznych niecek w pełnym odpływie.",
          warning: "Uwaga na niespodziewane fale",
        },
        {
          title: "Najlepsza Pora Roku i Woda",
          description:
            "Łagodny klimat panuje tu przez cały rok, ale wrzesień i październik przynoszą najsłabszy wiatr pasatowy i najcieplejszą wodę w oceanie (22–24 °C). Latem wieje rześka bryza z północnego wschodu, a zimą (woda 19–20 °C) silny przybój często pozwala jedynie na podziwianie wybrzeża z bezpiecznej ścieżki.",
          warning: "Najlepiej we wrześniu i październiku",
        },
        {
          title: "Brak Infrastruktury: Co Zabrać",
          description:
            "Na Playa del Valle nie ma ratowników, toalet, pryszniców, koszy na śmieci, cienia ani barów, a zasięg telefonu pod klifami bywa słaby. Zabierz minimum 1,5 l wody na osobę, przekąski, nakrycie głowy, lekką kurtkę przeciwwiatrową i biodegradowalny krem z filtrem.",
          warning: "100% dzikiej natury bez usług",
        },
        {
          title: "Zachody Słońca i Fotografia",
          description:
            "Ekspozycja wprost na zachód sprawia, że o złotej godzinie mokry czarny bazalt i gładkie tafle basenów działają jak naturalne lustra. Obiektyw szerokokątny świetnie oddaje skalę wybrzeża; chroń sprzęt przed słoną mgiełką i zejdź ze skał przed zapadnięciem zmroku.",
          warning: "Opuść skały przed zmierzchem",
        },
      ],
    },
    nature: {
      eyebrow: "Bioróżnorodność i Ekoturystyka",
      title: "Życie Międzypływowe i Odpowiedzialne Zwiedzanie",
      subtitle:
        "Każdy basen skalny to miniaturowy morski ekosystem odnawiany dwa razy dziennie przez Atlantyk. Jego zachowanie zależy od uważności odwiedzających.",
      marineTitle: "Morskie Życie w Skalnych Nieckach",
      marineText:
        "Wpatrując się w przejrzystą wodę i mokre skały strefy rozbryzgu, łatwo dostrzec symbol kanaryjskich wybrzeży: czerwonego kraba skalnego (Grapsus adscensionis, lokalnie cangrejo moro), zwinnie przemykającego po czarnym bazalcie. Pod powierzchnią żyją kolorowe wargacze (pejeverdes), ślizgi, młode cefale, ukwiały, ukryte w szczelinach jeżowce oraz czaszołki i ślimaki morskie. Snurkując podczas spokojnego odpływu, obserwuj przyrodę bez dotykania zwierząt i przewracania kamieni.",
      coastalTitle: "Wiewiórki, Ptaki Morskie i Chronione Klify",
      coastalText:
        "Wzdłuż kamiennych murków i ścieżek często pojawiają się ciekawskie wiewiórki berberyjskie (Atlantoxerus getulus). Nie należy ich dokarmiać: to gatunek introdukowany, a ludzkie jedzenie szkodzi ich zdrowiu i zaburza lokalny ekosystem. W stromych ścianach Parku Krajobrazowego Betancuria gniazdują natomiast chronione ptaki morskie, takie jak burzyk żółtodzioby, oraz kanaryjski ścierwnik (guirre).",
      ethicsTitle: "Zasady Odpowiedzialnej Wizyty",
      ethicsItems: [
        "Nie dokarmiaj wiewiórek berberyjskich i nie niepokój krabów, mięczaków ani ryb w basenach.",
        "Nie układaj kamiennych kopczyków: przenoszenie głazów niszczy mikrosiedliska jaszczurek i bezkręgowców oraz przyspiesza erozję.",
        "Nakładaj mineralny lub wodoodporny krem UV odpowiednio wcześniej przed wejściem do wody, aby nie zanieczyszczać zamkniętych niecek.",
        "Zabierz ze sobą wszystkie śmieci – łącznie ze skórkami owoców – oraz szanuj lokalne drogi rolnicze i zamknięte bramy pastwisk.",
      ],
    },
    map: {
      eyebrow: "Dojazd i Lokalizacja",
      title: "Jak Dojechać do Aguas Verdes i Playa del Valle",
      subtitle:
        "Aguas Verdes leży na zachodnim wybrzeżu gminy Betancuria; dojedziesz tu samochodem malowniczymi drogami asfaltowymi i krótkim gruntowym odcinkiem przy samym oceanie.",
      stepsTitle: "Trasa Krok po Kroku",
      steps: [
        {
          title: "1. Droga FV-30 do Llanos de la Concepción",
          description:
            "Z Puerto del Rosario lub lotniska jedź drogą FV-20 w głąb wyspy i zjedź na FV-207 / FV-30; jadąc z Betancurii lub południa, kieruj się widokową górską trasą FV-30 na północ do miejscowości Llanos de la Concepción.",
        },
        {
          title: "2. Zjazd na zachód na Playa del Valle / Aguas Verdes (~8 km)",
          description:
            "Na skraju Llanos de la Concepción (w stronę Valle de Santa Inés) skręć zgodnie z drogowskazem na zachód w lokalną drogę FV-320. Początkowy odcinek jest asfaltowy, a tuż przy wybrzeżu przechodzi w szutrowo-gruntową drogę; jedź powoli i zaparkuj na zatoczkach, nie blokując bram.",
        },
        {
          title: "3. Spacer wybrzeżem w prawo / na północ (5–10 min)",
          description:
            "Po zaparkowaniu przy kamienistej zatoce Playa del Valle stań twarzą do oceanu i idź ścieżką po skałach w prawo (na północ). Pierwsze dostępne baseny zobaczysz po kilku minutach; idąc dalej wzdłuż 6-kilometrowego brzegu, znajdziesz zupełnie puste niecki.",
        },
      ],
      distancesTitle: "Orientacyjny Czas Dojazdu Samochodem",
      distances: [
        { from: "Betancuria (historyczne miasteczko)", time: "~15 min (10 km)", route: "Drogą FV-30 na północ" },
        { from: "Puerto del Rosario / Lotnisko (FUE)", time: "~35–40 min (30 km)", route: "Przez FV-20 i FV-207" },
        { from: "Caleta de Fuste", time: "~40 min (35 km)", route: "Przez FV-20 w stronę Llanos" },
        { from: "Corralejo / El Cotillo", time: "~50–55 min (48 km)", route: "Przez FV-10 / La Oliva / FV-207" },
        { from: "Costa Calma / Morro Jable", time: "~65–90 min (70–95 km)", route: "Przez FV-2, Pájara i FV-30" },
      ],
      municipality: "Gmina i Obszar Chroniony",
      municipalityValue: "Betancuria · Park Krajobrazowy",
      coordinates: "Współrzędne GPS",
      coordinatesValue: "28.4862° N, 14.0948° W",
      roadType: "Ostatni odcinek i parking",
      roadTypeValue: "Końcówka szutrowa · Bezpłatne zatoczki",
    },
    surroundings: {
      eyebrow: "Trasa po Zachodnim Wybrzeżu",
      title: "Co Warto Zobaczyć w Okolicy",
      subtitle:
        "Gdy zaczyna się przypływ, warto połączyć wizytę nad oceanem ze zwiedzaniem górskiego wnętrza Betancurii – najstarszej i najbardziej malowniczej części Fuerteventury.",
      places: [
        {
          name: "Historyczna Betancuria",
          distance: "15 minut samochodem",
          description:
            "Założona w 1404 roku pierwsza stolica Wysp Kanaryjskich urzeka bielonymi uliczkami, kościołem Santa María, Muzeum Archeologicznym i tradycyjnymi restauracjami serwującymi kozi ser Majorero.",
        },
        {
          name: "Punkty Widokowe Morro Velosa oraz Guise y Ayose",
          distance: "12 minut samochodem",
          description:
            "Rozległe panoramy masywu Betancurii i północnych równin wyspy z monumentalnymi posągami z brązu przedstawiającymi dawnych rdzennych władców Fuerteventury.",
        },
        {
          name: "Vega de Río Palmas i Wąwóz Las Peñitas",
          distance: "20 minut samochodem",
          description:
            "Zielona oaza palm kanaryjskich i wygładzonych sjenitowych skał, skąd krótki szlak pieszy prowadzi do maleńkiej kamiennej pustelni patronki wyspy, Virgen de la Peña.",
        },
        {
          name: "Puertito de los Molinos i Jaskinie Ajuy",
          distance: "25–35 minut samochodem",
          description:
            "Na północy czeka zaciszna osada rybacka Los Molinos, a na południu Pomnik Przyrody Ajuy z czarną wulkaniczną plażą i potężnymi jaskiniami morskimi.",
        },
      ],
      stayNote: {
        title: "Spokojny nocleg na zachodnim wybrzeżu",
        beforeLink:
          "W przeciwieństwie do kurortów na wschodzie wyspy, przy Playa del Valle nie ma hoteli, sklepów ani klubów – znajduje się tu jedynie niewielkie, kameralne osiedle na skraju parku krajobrazowego. Osoby chcące skorzystać z porannych odpływów w ciszy lub podziwiać gwiaździste niebo bez nocnego powrotu przez góry mogą sprawdzić ",
        linkText: "noclegi w Aguas Verdes",
        afterLink:
          " jako spokojną bazę wypadową do odkrywania Betancurii i zachodniego wybrzeża.",
      },
    },
    faq: {
      eyebrow: "Najczęstsze Pytania",
      title: "Pytania i Odpowiedzi o Aguas Verdes (FAQ)",
      subtitle:
        "Konkretne i rzetelne odpowiedzi na pytania najczęściej zadawane przed wyjazdem nad wulkaniczne baseny.",
      items: [
        {
          question: "Kiedy najlepiej odwiedzić naturalne baseny Aguas Verdes?",
          answer:
            "Zawsze w porze odpływu (niskiej wody) oraz w dni ze spokojnym oceanem. Najlepiej przyjechać od 90 minut do dwóch godzin przed najniższym punktem odpływu, kiedy zewnętrzne progi bazaltowe chronią niecki przed falami, i opuścić skały wraz z początkiem przypływu.",
        },
        {
          question: "Jak głębokie są baseny i czy można w nich pływać lub snurkować?",
          answer:
            "Głębokość różni się w zależności od niecki: wiele sięga od kostek do pasa i służy do spokojnego relaksu, natomiast większe baseny osiągają 1,5–2 metry głębokości. W tych głębszych można snurkować w bezwietrzne dni podczas pełnego odpływu, stale kontrolując stan morza na zewnątrz.",
        },
        {
          question: "Czy do Aguas Verdes można dojechać zwykłym samochodem z wypożyczalni?",
          answer:
            "Tak, większość turystów dociera zwykłym autem osobowym, jadąc bardzo powoli i ostrożnie po ostatnim nieutwardzonym odcinku szutrowym przed Playa del Valle. Wyższe zawieszenie zwiększa komfort, a przed wyjazdem warto sprawdzić warunki ubezpieczenia wypożyczalni dotyczące dróg gruntowych.",
        },
        {
          question: "Czy baseny Aguas Verdes są bezpieczne dla dzieci?",
          answer:
            "Nie jest to typowe kąpielisko rodzinne i miejsce nie nadaje się dla małych dzieci ani wózków ze względu na ostre skały wulkaniczne, brak ratowników i bliskość silnych fal Atlantyku. Starsze, sprawnie poruszające się dzieci mogą wejść tylko do dobrze osłoniętych wewnętrznych niecek w szczycie odpływu, w butach do wody i pod stałą opieką dorosłych.",
        },
        {
          question: "Czy można kąpać się bezpośrednio na plaży Playa del Valle?",
          answer:
            "Kąpiel w otwartym oceanie na Playa del Valle jest zdecydowanie odradzana z uwagi na bardzo silne prądy wsteczne i gwałtowne fale rozbijające się o kamienie. Bezpieczna kąpiel możliwa jest wyłącznie w osłoniętych basenach skalnych na północ od plaży podczas odpływu.",
        },
        {
          question: "Czy na miejscu są restauracje, toalety lub zasięg telefoniczny?",
          answer:
            "Nie – całe wybrzeże jest całkowicie dziewicze (brak toalet, pryszniców, ratowników, koszy na śmieci i gastronomii), a sygnał komórkowy pod klifami bywa przerywany. Najbliższe kawiarnie, sklepy i restauracje znajdują się 10–15 minut jazdy w głębi lądu: w Llanos de la Concepción, Valle de Santa Inés oraz Betancurii.",
        },
        {
          question: "Jak daleko idzie się z parkingu do naturalnych basenów?",
          answer:
            "Pierwsze łatwo dostępne niecki znajdują się zaledwie 5–10 minut spacerem w prawo (na północ) od Playa del Valle wzdłuż nadmorskiej ścieżki i półek skalnych. Ponieważ skaliste wybrzeże ciągnie się przez około 6 kilometrów, miłośnicy trekkingu mogą pójść dalej na północ w poszukiwaniu odludnych zatoczek.",
        },
        {
          question: "Czy wstęp do Aguas Verdes jest płatny lub wymaga rezerwacji?",
          answer:
            "Nie. Dostęp do Playa del Valle i naturalnych basenów Aguas Verdes jest całkowicie bezpłatny i otwarty przez cały rok, jednak ze względów bezpieczeństwa miejsce to należy odwiedzać wyłącznie za dnia i podczas odpływu.",
        },
      ],
    },
    footer: {
      disclaimer:
        "Jest to niezależny przewodnik turystyczny opublikowany przez My Fuerta Ltd. w celu przekazywania rzetelnych informacji i promowania odpowiedzialnego korzystania z przyrody. Strona nie jest oficjalnie powiązana z lokalną Wspólnotą Mieszkaniową ani administracją publiczną.",
      copyright: "© 2026 My Fuerta Ltd. Wszelkie prawa zastrzeżone.",
    },
  },
} satisfies Record<Locale, Translation>
