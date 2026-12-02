export type Locale = "es" | "en" | "de" | "pl"

export interface Translation {
  header: {
    logo: string
  }
  hero: {
    title: string
    subtitle: string
    scroll: string
    altImage: string
  }
  intro: {
    title: string
    p1: string
    p2: string
    p3: string
    p4: string
  }
  info: {
    title: string
    subtitle: string
    cards: readonly {
      title: string
      description: string
      warning: string
    }[]
  }
  map: {
    title: string
    subtitle: string
    municipality: string
    municipalityValue: string
    fromAirport: string
    fromAirportValue: string
    roadType: string
    roadTypeValue: string
  }
  footer: {
    disclaimer: string
    copyright: string
  }
}

export const translations = {
  es: {
    header: {
      logo: "Aguas Verdes",
    },
    hero: {
      title: "Aguas Verdes: Charco de los Peñascos",
      subtitle: "El secreto mejor guardado de Fuerteventura",
      scroll: "Desliza para explorar",
      altImage: "Piscinas naturales de Aguas Verdes en Fuerteventura",
    },
    intro: {
      title: "Donde el Atlántico se funde con la roca volcánica",
      p1: "En la costa oeste de Fuerteventura, lejos de las rutas turísticas convencionales, se esconde un tesoro natural de extraordinaria belleza. Las <strong>Piscinas Naturales de Aguas Verdes</strong>, también conocidas como el <em>Charco de los Peñascos</em>, representan uno de los fenómenos geológicos más fascinantes del archipiélago canario.",
      p2: "Formadas durante miles de años por la acción incesante del océano Atlántico sobre la roca basáltica volcánica, estas piscinas naturales ofrecen un espectáculo visual que desafía cualquier descripción. El contraste entre el negro profundo del basalto y las aguas de tonalidades verdes y turquesas crea un paisaje que parece sacado de otro planeta.",
      p3: "El nombre <em>\"Aguas Verdes\"</em> no es casual. La particular composición mineral de las rocas volcánicas, combinada con la presencia de algas microscópicas y el reflejo de la luz solar sobre las aguas poco profundas, produce esa característica coloración esmeralda que ha cautivado a viajeros y fotógrafos de todo el mundo.",
      p4: "Este enclave natural forma parte del paisaje protegido de la costa occidental de Fuerteventura, donde la isla muestra su cara más salvaje y auténtica. Aquí, el tiempo parece detenerse, y el visitante puede experimentar la conexión primordial entre el mar, la tierra y el cielo que define la esencia misma de las Islas Canarias.",
    },
    info: {
      title: "Información Esencial",
      subtitle: "Antes de visitar Aguas Verdes, es fundamental conocer estos aspectos de seguridad",
      cards: [
        {
          title: "Las Mareas",
          description: "Visitar las piscinas naturales únicamente es seguro durante la marea baja. Consulta las tablas de mareas antes de planificar tu visita y nunca subestimes el poder del océano Atlántico.",
          warning: "Solo visitar con marea baja",
        },
        {
          title: "Acceso",
          description: "El camino hacia las piscinas transcurre sobre terreno de roca basáltica volcánica, extremadamente irregular y afilada. Calzado resistente de montaña es absolutamente imprescindible.",
          warning: "Terreno de basalto afilado",
        },
        {
          title: "Seguridad",
          description: "El oleaje atlántico puede ser extremadamente peligroso e impredecible. Las olas pueden alcanzar las piscinas sin previo aviso. Mantén siempre vigilancia constante del mar.",
          warning: "Oleaje atlántico peligroso",
        },
      ],
    },
    map: {
      title: "Cómo llegar",
      subtitle: "Las piscinas naturales se encuentran en la costa oeste de Fuerteventura, accesibles desde el municipio de Betancuria",
      municipality: "Municipio",
      municipalityValue: "Betancuria",
      fromAirport: "Desde Puerto del Rosario",
      fromAirportValue: "~45 minutos",
      roadType: "Tipo de vía",
      roadTypeValue: "Pista de tierra",
    },
    footer: {
      disclaimer: "Esta es una guía turística independiente publicada por My Fuerta Ltd. para el disfrute responsable del entorno natural. No tiene afiliación oficial con la Comunidad de Propietarios local ni con la administración pública.",
      copyright: "© 2026 My Fuerta Ltd. Todos los derechos reservados.",
    },
  },
  en: {
    header: {
      logo: "Aguas Verdes",
    },
    hero: {
      title: "Aguas Verdes: Charco de los Peñascos",
      subtitle: "Fuerteventura's best kept secret",
      scroll: "Scroll to explore",
      altImage: "Natural pools of Aguas Verdes in Fuerteventura",
    },
    intro: {
      title: "Where the Atlantic meets volcanic rock",
      p1: "On the west coast of Fuerteventura, far from conventional tourist routes, lies a natural treasure of extraordinary beauty. The <strong>Natural Pools of Aguas Verdes</strong>, also known as <em>Charco de los Peñascos</em>, represent one of the most fascinating geological phenomena of the Canary Islands archipelago.",
      p2: "Formed over thousands of years by the relentless action of the Atlantic Ocean on volcanic basalt rock, these natural pools offer a visual spectacle that defies any description. The contrast between the deep black of the basalt and the green and turquoise-toned waters creates a landscape that seems from another planet.",
      p3: "The name <em>\"Aguas Verdes\"</em> (Green Waters) is no coincidence. The particular mineral composition of the volcanic rocks, combined with the presence of microscopic algae and the reflection of sunlight on the shallow waters, produces that characteristic emerald coloration that has captivated travelers and photographers from around the world.",
      p4: "This natural enclave is part of the protected landscape of Fuerteventura's west coast, where the island shows its wildest and most authentic face. Here, time seems to stand still, and visitors can experience the primordial connection between sea, land, and sky that defines the very essence of the Canary Islands.",
    },
    info: {
      title: "Essential Information",
      subtitle: "Before visiting Aguas Verdes, it is essential to know these safety aspects",
      cards: [
        {
          title: "The Tides",
          description: "Visiting the natural pools is only safe during low tide. Check the tide tables before planning your visit and never underestimate the power of the Atlantic Ocean.",
          warning: "Only visit at low tide",
        },
        {
          title: "Access",
          description: "The path to the pools runs over extremely uneven and sharp volcanic basalt rock terrain. Sturdy mountain footwear is absolutely essential.",
          warning: "Sharp basalt terrain",
        },
        {
          title: "Safety",
          description: "Atlantic waves can be extremely dangerous and unpredictable. Waves can reach the pools without warning. Always maintain constant vigilance of the sea.",
          warning: "Dangerous Atlantic swell",
        },
      ],
    },
    map: {
      title: "How to get there",
      subtitle: "The natural pools are located on the west coast of Fuerteventura, accessible from the municipality of Betancuria",
      municipality: "Municipality",
      municipalityValue: "Betancuria",
      fromAirport: "From Puerto del Rosario",
      fromAirportValue: "~45 minutes",
      roadType: "Road type",
      roadTypeValue: "Dirt track",
    },
    footer: {
      disclaimer: "This is an independent tourist guide published by My Fuerta Ltd. for responsible enjoyment of the natural environment. It has no official affiliation with the local Homeowners Association or public administration.",
      copyright: "© 2026 My Fuerta Ltd. All rights reserved.",
    },
  },
  de: {
    header: {
      logo: "Aguas Verdes",
    },
    hero: {
      title: "Aguas Verdes: Charco de los Peñascos",
      subtitle: "Fuerteventuras bestgehütetes Geheimnis",
      scroll: "Scrollen um zu entdecken",
      altImage: "Natürliche Schwimmbecken von Aguas Verdes auf Fuerteventura",
    },
    intro: {
      title: "Wo der Atlantik auf Vulkangestein trifft",
      p1: "An der Westküste Fuerteventuras, abseits der konventionellen Touristenrouten, verbirgt sich ein Naturschatz von außergewöhnlicher Schönheit. Die <strong>Natürlichen Schwimmbecken von Aguas Verdes</strong>, auch bekannt als <em>Charco de los Peñascos</em>, stellen eines der faszinierendsten geologischen Phänomene des kanarischen Archipels dar.",
      p2: "Geformt über Tausende von Jahren durch die unaufhörliche Einwirkung des Atlantischen Ozeans auf das vulkanische Basaltgestein, bieten diese natürlichen Pools ein visuelles Spektakel, das jeder Beschreibung trotzt. Der Kontrast zwischen dem tiefen Schwarz des Basalts und den grün- und türkisfarbenen Wassern schafft eine Landschaft, die wie von einem anderen Planeten erscheint.",
      p3: "Der Name <em>\"Aguas Verdes\"</em> (Grüne Wasser) ist kein Zufall. Die besondere Mineralzusammensetzung der Vulkangesteine, kombiniert mit dem Vorhandensein mikroskopischer Algen und der Reflexion des Sonnenlichts auf dem flachen Wasser, erzeugt diese charakteristische smaragdgrüne Färbung, die Reisende und Fotografen aus der ganzen Welt fasziniert hat.",
      p4: "Diese natürliche Enklave ist Teil der geschützten Landschaft der Westküste Fuerteventuras, wo die Insel ihr wildestes und authentischstes Gesicht zeigt. Hier scheint die Zeit stillzustehen, und Besucher können die ursprüngliche Verbindung zwischen Meer, Land und Himmel erleben, die das Wesen der Kanarischen Inseln ausmacht.",
    },
    info: {
      title: "Wichtige Informationen",
      subtitle: "Vor dem Besuch von Aguas Verdes ist es wichtig, diese Sicherheitsaspekte zu kennen",
      cards: [
        {
          title: "Die Gezeiten",
          description: "Der Besuch der natürlichen Pools ist nur bei Ebbe sicher. Überprüfen Sie die Gezeitentabellen, bevor Sie Ihren Besuch planen, und unterschätzen Sie niemals die Kraft des Atlantischen Ozeans.",
          warning: "Nur bei Ebbe besuchen",
        },
        {
          title: "Zugang",
          description: "Der Weg zu den Pools führt über extrem unebenes und scharfkantiges vulkanisches Basaltgestein. Stabiles Bergschuhwerk ist absolut unerlässlich.",
          warning: "Scharfes Basaltgelände",
        },
        {
          title: "Sicherheit",
          description: "Atlantische Wellen können extrem gefährlich und unberechenbar sein. Wellen können die Pools ohne Vorwarnung erreichen. Behalten Sie immer konstante Wachsamkeit über das Meer.",
          warning: "Gefährliche Atlantikwellen",
        },
      ],
    },
    map: {
      title: "Anfahrt",
      subtitle: "Die natürlichen Pools befinden sich an der Westküste von Fuerteventura, erreichbar von der Gemeinde Betancuria",
      municipality: "Gemeinde",
      municipalityValue: "Betancuria",
      fromAirport: "Von Puerto del Rosario",
      fromAirportValue: "~45 Minuten",
      roadType: "Straßentyp",
      roadTypeValue: "Schotterweg",
    },
    footer: {
      disclaimer: "Dies ist ein unabhängiger Reiseführer, herausgegeben von My Fuerta Ltd. für den verantwortungsvollen Genuss der natürlichen Umgebung. Er hat keine offizielle Verbindung mit der örtlichen Eigentümergemeinschaft oder der öffentlichen Verwaltung.",
      copyright: "© 2026 My Fuerta Ltd. Alle Rechte vorbehalten.",
    },
  },
  pl: {
    header: {
      logo: "Aguas Verdes",
    },
    hero: {
      title: "Aguas Verdes: Charco de los Peñascos",
      subtitle: "Najlepiej strzeżony sekret Fuerteventury",
      scroll: "Przewiń, aby odkryć",
      altImage: "Naturalne baseny Aguas Verdes na Fuerteventurze",
    },
    intro: {
      title: "Gdzie Atlantyk spotyka się ze skałą wulkaniczną",
      p1: "Na zachodnim wybrzeżu Fuerteventury, z dala od konwencjonalnych szlaków turystycznych, kryje się naturalny skarb niezwykłego piękna. <strong>Naturalne Baseny Aguas Verdes</strong>, znane również jako <em>Charco de los Peñascos</em>, stanowią jedno z najbardziej fascynujących zjawisk geologicznych archipelagu Wysp Kanaryjskich.",
      p2: "Ukształtowane przez tysiące lat nieustannym działaniem Oceanu Atlantyckiego na wulkaniczny bazalt, te naturalne baseny oferują wizualny spektakl, który wymyka się wszelkim opisom. Kontrast między głęboką czernią bazaltu a wodami o zielonkawych i turkusowych odcieniach tworzy krajobraz, który wydaje się pochodzić z innej planety.",
      p3: "Nazwa <em>\"Aguas Verdes\"</em> (Zielone Wody) nie jest przypadkowa. Szczególna kompozycja mineralna skał wulkanicznych w połączeniu z obecnością mikroskopijnych glonów i odbiciem światła słonecznego na płytkich wodach wytwarza tę charakterystyczną szmaragdową barwę, która zauroczyła podróżników i fotografów z całego świata.",
      p4: "Ta naturalna enklawa jest częścią chronionego krajobrazu zachodniego wybrzeża Fuerteventury, gdzie wyspa pokazuje swoje najbardziej dzikie i autentyczne oblicze. Tutaj czas zdaje się zatrzymywać, a odwiedzający mogą doświadczyć pierwotnej więzi między morzem, ziemią i niebem, która definiuje samą istotę Wysp Kanaryjskich.",
    },
    info: {
      title: "Niezbędne Informacje",
      subtitle: "Przed wizytą w Aguas Verdes należy koniecznie poznać te aspekty bezpieczeństwa",
      cards: [
        {
          title: "Pływy",
          description: "Odwiedzanie naturalnych basenów jest bezpieczne tylko podczas odpływu. Sprawdź tabele pływów przed zaplanowaniem wizyty i nigdy nie lekceważ siły Oceanu Atlantyckiego.",
          warning: "Odwiedzaj tylko podczas odpływu",
        },
        {
          title: "Dostęp",
          description: "Droga do basenów prowadzi przez niezwykle nierówny i ostry teren wulkaniczny bazaltowy. Solidne obuwie górskie jest absolutnie niezbędne.",
          warning: "Ostry teren bazaltowy",
        },
        {
          title: "Bezpieczeństwo",
          description: "Fale atlantyckie mogą być niezwykle niebezpieczne i nieprzewidywalne. Fale mogą dotrzeć do basenów bez ostrzeżenia. Zawsze zachowuj stałą czujność względem morza.",
          warning: "Niebezpieczne fale atlantyckie",
        },
      ],
    },
    map: {
      title: "Jak dojechać",
      subtitle: "Naturalne baseny znajdują się na zachodnim wybrzeżu Fuerteventury, dostępne z gminy Betancuria",
      municipality: "Gmina",
      municipalityValue: "Betancuria",
      fromAirport: "Z Puerto del Rosario",
      fromAirportValue: "~45 minut",
      roadType: "Typ drogi",
      roadTypeValue: "Droga gruntowa",
    },
    footer: {
      disclaimer: "Jest to niezależny przewodnik turystyczny opublikowany przez My Fuerta Ltd. w celu odpowiedzialnego korzystania ze środowiska naturalnego. Nie ma oficjalnego powiązania ze lokalną Wspólnotą Mieszkaniową ani administracją publiczną.",
      copyright: "© 2026 My Fuerta Ltd. Wszelkie prawa zastrzeżone.",
    },
  },
} satisfies Record<Locale, Translation>
