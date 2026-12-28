// Cambio lingua EN / IT. L'inglese resta nell'HTML, qui ci sono solo le traduzioni.
(function () {
    'use strict';

    // chiave: testo inglese (spazi singoli). valore: testo italiano (può contenere HTML)
    const IT = {
        // menu e parti comuni
        'Home': 'Home',
        'About Me': 'Chi sono',
        'My Resume': 'Curriculum',
        'My resume': 'Curriculum',
        'Projects': 'Progetti',
        'Projects:': 'Progetti:',
        'Project Gallery': 'Galleria',
        'Other Projects': 'Altri progetti',
        'Toggle navigation': 'Apri il menu',
        'source code': 'codice sorgente',
        'Template (modified):': 'Template (modificato):',
        'Back to the homepage': 'Torna alla home',
        'Back to Homepage': 'Torna alla home',

        // home
        'Italy • Electronic Engineer • Maker': 'Italia • Ingegnere elettronico • Maker',
        'My name is Filippo Petri and I am an electronic engineer. I graduated from the University of Udine, after qualifying as an electronic technician at I.S.I.S. A. Malignani.':
            `Mi chiamo Filippo Petri e sono un ingegnere elettronico. Mi sono laureato all'<a href="https://www.uniud.it/it">Università di Udine</a>, dopo il diploma di tecnico elettronico all'<a href="https://malignani.edu.it/">I.S.I.S. A. Malignani</a>.`,
        'I have enjoyed tinkering with electronics and mechanics since I was a child. I also love photography, robotics, web design and building things with 3D printers and CNC machines.':
            `Fin da bambino mi appassionano l'elettronica e la meccanica. Amo anche la fotografia, la robotica, il web design e costruire oggetti con stampanti 3D e macchine CNC.`,
        'School, university and many personal projects gave me skills in CAD design, PCB making, networking, web development, Arduino and software engineering. I am always keen to learn and improve.':
            `La scuola, l'università e molti progetti personali mi hanno dato competenze in progettazione CAD, realizzazione di PCB, reti, sviluppo web, Arduino e ingegneria del software. Ho sempre voglia di imparare e migliorare.`,
        'Work Experience': 'Esperienze lavorative',
        'Production Engineer': 'Production Engineer',
        '• 2024 - Present': '• 2024 - oggi',
        '- Amaro (UD) • 2024 - Present': '- Amaro (UD) • 2024 - oggi',
        'Erasmus+ Traineeship': 'Tirocinio Erasmus+',
        'Mechatronics technician': 'Tecnico meccatronico',
        'Education': 'Formazione',
        'Electronic Engineering degree': 'Laurea in Ingegneria elettronica',
        '• 2017 - 2024': '• 2017 - 2024',
        'Electronic technician graduation': 'Diploma di tecnico elettronico',
        'Certifications': 'Certificazioni',
        'First Certificate in English (B2)': 'First Certificate in English (B2)',
        'Solidworks course certification': 'Attestato del corso SolidWorks',
        'SolidWorks Course Certificate': 'Attestato del corso SolidWorks',
        'ICDL Certification': 'Certificazione ICDL',

        // schede progetto
        'Electronic Engineering thesis': 'Tesi di Ingegneria elettronica',
        'Electronic engineering thesis': 'Tesi di Ingegneria elettronica',
        'Electronic Engineering Thesis': 'Tesi di Ingegneria elettronica',
        '3D printed Hexapod robot': 'Robot esapode stampato in 3D',
        '3D printed Quadruped robot': 'Robot quadrupede stampato in 3D',
        'Hexapod robot': 'Robot esapode',
        'Hexapod Robot': 'Robot esapode',
        'Quadruped robot': 'Robot quadrupede',
        'Full e-commerce web app': 'Web app e-commerce completa',
        'Smart Thermostat': 'Termostato smart',
        'TNA web app': 'Web app TNA',

        // termostato
        'Design and development of a connected thermostat capable of controlling a boiler or heat pump based on the user-set temperature and the surrounding environment. The device supports personalized scheduling by time and day of the week and offers smart features through Wi-Fi connectivity, seamlessly integrating with Home Assistant-based smart home systems.':
            'Progettazione e sviluppo di un termostato connesso che controlla una caldaia o una pompa di calore in base alla temperatura impostata e all\'ambiente. Permette di programmare orari e giorni della settimana. Grazie al Wi-Fi si integra con le case domotiche basate su Home Assistant.',
        'Smart Thermostat installed': 'Termostato installato',
        'Section view of plastic case and 2 boards': 'Sezione del contenitore in plastica e delle 2 schede',
        'The project includes:': 'Il progetto comprende:',
        'Power supply from the mains and communication with the heater/boiler.': 'Alimentazione da rete e comunicazione con la caldaia.',
        'Microcontroller programming to manage all smart functionalities.': 'Programmazione del microcontrollore per tutte le funzioni smart.',
        'Design and production of printed circuit boards for complete thermostat control and intelligent display with touch inputs.':
            'Progettazione e produzione dei circuiti stampati per il controllo del termostato e per il display con comandi touch.',
        'Design and production of printed circuit boards for complete thermostat control and intelligent display with touch imputs.':
            'Progettazione e produzione dei circuiti stampati per il controllo del termostato e per il display con comandi touch.',
        'Design and creation of a plastic enclosure to house all components.': 'Progettazione e realizzazione del contenitore in plastica per tutti i componenti.',
        'A complete project combining electronics, programming, and mechanical design to deliver a modern, intelligent, and fully connected thermostat.':
            'Un progetto completo che unisce elettronica, programmazione e progettazione meccanica in un termostato moderno e connesso.',
        'This thermostat is designed to be connected with Home Assistant using ESPHome framework.':
            'Il termostato si collega a <a href="https://www.home-assistant.io/" target="_blank">Home Assistant</a> tramite il framework <a href="https://esphome.io/" target="_blank">ESPHome</a>.',
        'Thermostat PCB': 'PCB del termostato',
        'Thermostat PCB Display': 'PCB del display',
        'Thermostat PCB assembled': 'PCB del termostato assemblato',
        'Thermostat PCB Display assembled': 'PCB del display assemblato',
        'Wall plate installed with magnets': 'Piastra a muro con magneti',
        'Front cover with LED and touch pads channels': 'Frontale con le guide per LED e tasti touch',
        'Thermostat finished and installed': 'Termostato finito e installato',
        'Home Assistant device': 'Dispositivo in Home Assistant',

        // Hexy
        'Hexy is a two-degree-of-freedom hexapod robot controlled by an Arduino UNO board. This project was developed as a graduation project at A. Malignani during the 2016/2017 school year.':
            'Hexy è un robot esapode a due gradi di libertà controllato da una scheda Arduino UNO. L\'ho sviluppato come progetto di diploma all\'<a href="https://malignani.edu.it/">A. Malignani</a> nell\'anno scolastico 2016/2017.',
        'The robot has six legs, each powered by two digital servomotors, and includes a Bluetooth module for remote control via smartphone app. It’s equipped with a step-down DC-DC converter for power supply, along with an accelerometer and gyroscope for enhanced stability and movement precision.':
            'Il robot ha sei zampe, ognuna mossa da due servomotori digitali, e un modulo Bluetooth per il controllo da smartphone. Ha un convertitore DC-DC step-down per l\'alimentazione, un accelerometro e un giroscopio per stabilità e precisione.',
        'All necessary plastic parts were modeled in SolidWorks and 3D printed.': 'Ho modellato tutte le parti in plastica in SolidWorks e le ho stampate in 3D.',
        'A custom PCB was designed for the Arduino Uno to optimize and simplify all the electrical connections and include all the electronic components needed for the electric circuits.':
            'Ho progettato un PCB su misura per Arduino Uno, che semplifica i collegamenti e ospita tutti i componenti elettronici.',
        'First mechanical parts assembly': 'Primo assemblaggio delle parti meccaniche',
        'Bluetooth control app 1': 'App di controllo Bluetooth 1',
        'Bluetooth control app 2': 'App di controllo Bluetooth 2',

        // Turtlebot
        '2-DOF Quadruped Robot': 'Robot quadrupede a 2 gradi di libertà',
        'Turtlebot is a compact quadruped robot with 2 degrees of freedom per leg, fully 3D printed and controlled by an Arduino Mega board. Its design is inspired by Turtlebot.':
            'Turtlebot è un robot quadrupede compatto con <strong>2 gradi di libertà per zampa</strong>, stampato interamente in 3D e controllato da una scheda Arduino Mega. Il design si ispira a <a href="http://thingiverse.com/thing:152638" target="_blank">Turtlebot</a>.',
        'Specifications:': 'Specifiche:',
        'Controller: Arduino Mega': 'Controllore: Arduino Mega',
        'Degrees of Freedom: 2 per leg': 'Gradi di libertà: 2 per zampa',
        'Motors: 8 MG90 9g servomotors': 'Motori: 8 servomotori MG90 da 9 g',
        'Material: 3D printed PLA': 'Materiale: PLA stampato in 3D',
        'First mechanical test': 'Primo test meccanico',
        'First electronics test': 'Primo test elettronico',
        'Final testing': 'Test finale',
        'Turtlebot completed': 'Turtlebot completato',

        // TNA
        'Web Applications exam project AA. 2019-2020.': 'Progetto d\'esame di Applicazioni Web, A.A. 2019-2020.',
        'The project consists of the creation of a web app for the management of an e-commerce website with user registration, secure login, many db operations, product search functions, categories filters, profile management, recent orders, shopping cart and organization of available objects.':
            'Il progetto è una web app per gestire un sito e-commerce con registrazione utenti, accesso sicuro, operazioni sul database, ricerca prodotti, filtri per categoria, gestione del profilo, ordini recenti, carrello e gestione degli articoli disponibili.',
        'Login/Register': 'Accesso/Registrazione',
        'About': 'Chi siamo',
        'Technologies used:': 'Tecnologie usate:',
        'Shop': 'Negozio',
        'Homepage': 'Pagina iniziale',
        'Shopping cart': 'Carrello',
        'Profile 1': 'Profilo 1',
        'Profile 2': 'Profilo 2',
        'Profile 3': 'Profilo 3',
        'Profile 4': 'Profilo 4',

        // 404
        'Page Not Found': 'Pagina non trovata',
        'Oops! The page you are looking for does not exist.': 'Ops! La pagina che cerchi non esiste.'
    };
    IT['Check out the project on'] = 'Guarda il progetto su';

    // bandiere in SVG: le emoji delle bandiere non si vedono su Windows
    const FLAG_IT = '<svg viewBox="0 0 3 2" width="24" height="16" aria-hidden="true"><path fill="#009246" d="M0 0h1v2H0z"/><path fill="#fff" d="M1 0h1v2H1z"/><path fill="#ce2b37" d="M2 0h1v2H2z"/></svg>';
    const FLAG_GB = '<svg viewBox="0 0 60 40" width="24" height="16" aria-hidden="true"><path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="M0 0l60 40M60 0L0 40"/><path stroke="#c8102e" stroke-width="3" d="M0 0l60 40M60 0L0 40"/><path stroke="#fff" stroke-width="14" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60"/></svg>';

    let undo = [];

    const clean = s => s.replace(/\s+/g, ' ').trim();

    function toItalian() {
        document.querySelectorAll('h1,h2,h3,h4,p,li,a,span,figcaption').forEach(el => {
            const it = IT[clean(el.textContent)];
            if (!it) return;
            const old = el.innerHTML;
            // non cancellare immagini o icone
            // un testo semplice non deve cancellare link o span: li traduce il passo successivo
            if (el.children.length && !it.includes('<')) return;
            el.innerHTML = it;
            undo.push(() => { el.innerHTML = old; });
        });
        // testi sciolti, accanto a immagini o link
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            const old = node.nodeValue;
            const it = IT[clean(old)];
            if (!it || it.includes('<') || it === clean(old)) continue;
            const target = node;
            target.nodeValue = old.match(/^\s*/)[0] + it + old.match(/\s*$/)[0];
            undo.push(() => { target.nodeValue = old; });
        }
    }

    function setLanguage(lang, button) {
        undo.reverse().forEach(f => f());
        undo = [];
        if (lang === 'it') toItalian();
        document.documentElement.lang = lang;
        button.innerHTML = lang === 'it' ? FLAG_GB : FLAG_IT;
        button.setAttribute('aria-label', lang === 'it' ? 'Switch to English' : 'Passa all\'italiano');
        try { localStorage.setItem('lang', lang); } catch (e) { /* memoria non disponibile */ }
    }

    // "load" scatta dopo che main.js ha creato la galleria
    window.addEventListener('load', () => {
        const button = document.createElement('button');
        button.type = 'button';
        button.id = 'langToggle';
        button.style.cssText = 'position:fixed;top:10px;right:60px;width:40px;height:40px;border:0;border-radius:50%;padding:0;background:#444;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:1000';
        document.body.appendChild(button);

        let lang = 'en';
        try { lang = localStorage.getItem('lang') || 'en'; } catch (e) { /* resta inglese */ }
        setLanguage(lang, button);
        button.addEventListener('click', () => setLanguage(document.documentElement.lang === 'it' ? 'en' : 'it', button));
    });
}());
