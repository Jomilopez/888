import React, { useState, useEffect } from 'react';
import { 
    Plane, 
    Utensils, 
    BedDouble, 
    ShoppingBag, 
    Ambulance, 
    Bus,
    ArrowRight,
    ArrowLeft,
    RotateCw,
    Dice5,
    Bookmark,
    Cloud,
    Heart,
    Shuffle,
    Sparkles,
    Layers,
    Brain,
    Zap
} from 'lucide-react';
import Header from './components/Header';
import PhraseCard from './components/PhraseCard';
import ChatBot from './components/ChatBot';
import { CATEGORIES, TOPIC_DATA } from './constants';
import { Phrase, Topic, Pack, LanguageCode } from './types';

// Icon mapping helper - icons are now yellow on black background
const getIcon = (iconName: string) => {
    switch (iconName) {
        case 'Plane': return <Plane className="w-8 h-8 md:w-10 md:h-10 text-yellow-400" />;
        case 'Utensils': return <Utensils className="w-8 h-8 md:w-10 md:h-10 text-yellow-400" />;
        case 'BedDouble': return <BedDouble className="w-8 h-8 md:w-10 md:h-10 text-yellow-400" />;
        case 'ShoppingBag': return <ShoppingBag className="w-8 h-8 md:w-10 md:h-10 text-yellow-400" />;
        case 'Ambulance': return <Ambulance className="w-8 h-8 md:w-10 md:h-10 text-yellow-400" />;
        case 'Bus': return <Bus className="w-8 h-8 md:w-10 md:h-10 text-yellow-400" />;
        case 'Cloud': return <Cloud className="w-8 h-8 md:w-10 md:h-10 text-yellow-400" />;
        case 'Heart': return <Heart className="w-8 h-8 md:w-10 md:h-10 text-yellow-400" />;
        case 'Shuffle': return <Shuffle className="w-8 h-8 md:w-10 md:h-10 text-yellow-400" />;
        default: return <Plane className="w-8 h-8 md:w-10 md:h-10 text-yellow-400" />;
    }
};

const TUTORIAL_TRANSLATIONS: Record<LanguageCode, {
    back: string;
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
    cta: string;
}> = {
    es: {
        back: "Volver al Inicio",
        title: "Cómo usar",
        subtitle: "Una forma divertida e interactiva de dominar un nuevo idioma mediante el contexto y la repetición.",
        step1Title: "El Poder del 8",
        step1Desc: "Organizamos el aprendizaje en paquetes manejables de 8 frases. Esta 'Regla del 8' evita la saturación y ayuda a tu cerebro a digerir el vocabulario en diferentes categorías como Viajes, Comida o Citas.",
        step2Title: "Interactivo y Divertido",
        step2Desc: "¡Olvida las aburridas tablas de gramática! Haz clic para ver traducciones, escucha la pronunciación y usa el 'Daily Mix' para mezclar temas. Está diseñado para ser atractivo y práctico.",
        step3Title: "La Zona 'Segura'",
        step3Desc: "¿Una frase difícil? Haz clic en el icono de marcador para guardarla en tu carpeta de Guardados (tu lugar 'seguro'). Repásalas específicamente hasta dominarlas.",
        step4Title: "Memoriza Usando",
        step4Desc: "El objetivo no es solo leer, sino usar. La repetición continua y el cambio de contexto ayudan a pasar las frases de la memoria a corto plazo a la de largo plazo.",
        cta: "Empieza a Aprender Ahora"
    },
    nl: {
        back: "Terug naar Home",
        title: "Hoe werkt",
        subtitle: "Een leuke, interactieve manier om een nieuwe taal te leren door context en herhaling.",
        step1Title: "De Kracht van 8",
        step1Desc: "We organiseren het leren in beheersbare pakketten van 8 zinnen. Deze 'Regel van 8' voorkomt overbelasting en helpt je hersenen woordenschat te verwerken in categorieën zoals Reizen, Eten of Daten.",
        step2Title: "Interactief & Leuk",
        step2Desc: "Vergeet saaie grammaticatabellen! Klik om vertalingen te zien, luister naar uitspraken en gebruik de 'Daily Mix' om onderwerpen te husselen. Het is ontworpen om boeiend en praktisch te zijn.",
        step3Title: "De 'Veilige' Zone",
        step3Desc: "Vind je een zin moeilijk? Klik op het bladwijzerpictogram om deze op te slaan in je map Opgeslagen (je 'veilige' plek). Oefen deze specifiek totdat je ze onder de knie hebt.",
        step4Title: "Onthoud door te Doen",
        step4Desc: "Het doel is niet alleen lezen, maar gebruiken. Continue herhaling en contextwisseling helpen zinnen van het kortetermijn- naar het langetermijngeheugen te verplaatsen.",
        cta: "Begin Nu met Leren"
    },
    it: {
        back: "Torna alla Home",
        title: "Come usare",
        subtitle: "Un modo divertente e interattivo per padroneggiare una nuova lingua attraverso il contesto e la ripetizione.",
        step1Title: "Il Potere dell'8",
        step1Desc: "Organizziamo l'apprendimento in pacchetti gestibili di 8 frasi. Questa 'Regola dell'8' previene il sovraccarico e aiuta il cervello a digerire il vocabolario in categorie come Viaggi, Cibo o Incontri.",
        step2Title: "Interattivo e Divertente",
        step2Desc: "Dimentica le noiose tabelle grammaticali! Clicca per rivelare le traduzioni, ascolta la pronuncia e usa il 'Daily Mix' per mescolare gli argomenti. È progettato per essere coinvolgente e pratico.",
        step3Title: "La Zona 'Sicura'",
        step3Desc: "Trovi una frase difficile? Clicca sull'icona del segnalibro per salvarla nella cartella Salvati (il tuo posto 'sicuro'). Ripassale specificamente finché non le padroneggi.",
        step4Title: "Memorizza Usando",
        step4Desc: "L'obiettivo non è solo leggere, ma usare. La ripetizione continua e il cambio di contesto aiutano a spostare le frasi dalla memoria a breve termine a quella a lungo termine.",
        cta: "Inizia a Imparare Ora"
    },
    fr: {
        back: "Retour à l'Accueil",
        title: "Comment utiliser",
        subtitle: "Une façon amusante et interactive de maîtriser une nouvelle langue par le contexte et la répétition.",
        step1Title: "La Puissance du 8",
        step1Desc: "Nous organisons l'apprentissage en paquets gérables de 8 phrases. Cette 'Règle de 8' évite la surcharge et aide votre cerveau à digérer le vocabulaire dans des catégories comme Voyage, Nourriture ou Rencontres.",
        step2Title: "Interactif & Amusant",
        step2Desc: "Oubliez les tableaux de grammaire ennuyeux ! Cliquez pour révéler les traductions, écoutez la prononciation et utilisez le 'Daily Mix' pour mélanger les sujets. C'est conçu pour être engageant et pratique.",
        step3Title: "La Zone 'Sûre'",
        step3Desc: "Une phrase difficile ? Cliquez sur l'icône de signet pour l'enregistrer dans votre dossier Sauvegardé (votre lieu 'sûr'). Révisez-les spécifiquement jusqu'à ce que vous les maîtrisiez.",
        step4Title: "Mémoriser par l'Usage",
        step4Desc: "Le but n'est pas seulement de lire, mais d'utiliser. La répétition continue et le changement de contexte aident à déplacer les phrases de la mémoire à court terme vers la mémoire à long terme.",
        cta: "Commencer à Apprendre"
    },
    pl: {
        back: "Powrót",
        title: "Jak używać",
        subtitle: "Zabawny i interaktywny sposób na opanowanie języka poprzez kontekst i powtarzanie.",
        step1Title: "Moc 8",
        step1Desc: "Organizujemy naukę w pakiety po 8 zwrotów. Ta 'Zasada 8' zapobiega przeciążeniu i pomaga mózgowi przyswajać słownictwo w kategoriach takich jak Podróże czy Jedzenie.",
        step2Title: "Interaktywnie i zabawnie",
        step2Desc: "Zapomnij o nudnych tabelach! Kliknij, aby odkryć tłumaczenia, posłuchać wymowy i użyć 'Daily Mix' do mieszania tematów. Zaprojektowane, aby angażować.",
        step3Title: "Strefa 'Bezpieczna'",
        step3Desc: "Trudne zdanie? Kliknij ikonę zakładki, aby zapisać je w folderze Zapisane (twoje 'bezpieczne' miejsce). Ćwicz je, aż opanujesz do perfekcji.",
        step4Title: "Zapamiętuj przez używanie",
        step4Desc: "Celem jest używanie. Ciągłe powtarzanie i zmiana kontekstu pomagają przenieść zwroty z pamięci krótkotrwałej do długotrwałej.",
        cta: "Rozpocznij naukę"
    },
    uk: {
        back: "Назад",
        title: "Як користуватися",
        subtitle: "Веселий та інтерактивний спосіб опанувати мову через контекст і повторення.",
        step1Title: "Сила 8",
        step1Desc: "Ми організовуємо навчання у пакети по 8 фраз. Це 'Правило 8' запобігає перевантаженню і допомагає мозку засвоювати лексику в категоріях, як Подорожі чи Їжа.",
        step2Title: "Інтерактивно та весело",
        step2Desc: "Забудьте про нудні таблиці! Натисніть, щоб побачити переклад, прослухати вимову та використовуйте 'Daily Mix'. Це цікаво і практично.",
        step3Title: "Зона 'Безпеки'",
        step3Desc: "Складна фраза? Натисніть на закладку, щоб зберегти її у папці Збережені. Практикуйте їх, доки не вивчите.",
        step4Title: "Запам'ятовуйте через дію",
        step4Desc: "Мета — використовувати. Постійне повторення та зміна контексту допомагають перенести фрази з короткочасної пам'яті в довготривалу.",
        cta: "Почати навчання"
    }
};

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState('home');
    const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>('es');
    const [savedPhrases, setSavedPhrases] = useState<Phrase[]>([]);

    // Ensure we start at home
    useEffect(() => {
        setCurrentPage('home');
    }, []);

    useEffect(() => {
        try {
            const saved = localStorage.getItem('nextpack_saved');
            if (saved) {
                setSavedPhrases(JSON.parse(saved));
            }
        } catch (e) {
            console.error("Failed to load saved phrases", e);
        }
    }, []);

    const toggleSavePhrase = (phrase: Phrase) => {
        const exists = savedPhrases.some(p => p.id === phrase.id);
        let newSaved;
        if (exists) {
            newSaved = savedPhrases.filter(p => p.id !== phrase.id);
        } else {
            newSaved = [...savedPhrases, phrase];
        }
        setSavedPhrases(newSaved);
        localStorage.setItem('nextpack_saved', JSON.stringify(newSaved));
    };

    const isPhraseSaved = (id: string) => {
        return savedPhrases.some(p => p.id === id);
    };

    // --- Page Components ---

    const HomePage = () => (
        <div className="animate-fadeIn pb-24">
            <div className="text-center py-12 px-4">
                <div className="mb-6 flex justify-center">
                    <img 
                        src="logo.png" 
                        alt="8game.nl Logo" 
                        className="h-32 w-auto object-contain"
                    />
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
                    Language Learning
                </h1>
                <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-medium">
                    Context-based learning for travelers and professionals.
                </p>
                <button 
                    onClick={() => setCurrentPage('tutorial')}
                    className="mt-6 px-6 py-2 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-500 transition-colors shadow-sm inline-flex items-center"
                >
                    <Sparkles className="w-4 h-4 mr-2" />
                    How it works
                </button>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Random Mix Card */}
                    <div 
                        onClick={() => setCurrentPage('random-mix')}
                        className="bg-gray-900 rounded-xl shadow-sm border-2 border-gray-700 hover:border-yellow-400 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group relative"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Dice5 className="w-24 h-24 text-white" />
                        </div>
                        <div className="h-24 flex items-center justify-center transition-colors">
                            {getIcon('Shuffle')}
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">Daily Mix</h3>
                            <p className="text-gray-400 text-sm font-medium">A random mix of 8 phrases from all categories.</p>
                            <div className="mt-6 flex items-center text-black font-bold text-sm bg-yellow-400 py-2 px-4 rounded-lg w-fit group-hover:bg-white transition-colors">
                                <span>Shuffle Now</span>
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </div>
                        </div>
                    </div>

                    {CATEGORIES.map(cat => (
                        <div 
                            key={cat.id}
                            onClick={() => setCurrentPage(cat.id)}
                            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border-2 border-gray-100 dark:border-gray-700 hover:border-yellow-400 dark:hover:border-yellow-400 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group"
                        >
                            <div className={`${cat.color} h-24 flex items-center justify-center transition-colors`}>
                                {getIcon(cat.icon)}
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">{cat.name}</h3>
                                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Essential phrases for {cat.name.toLowerCase()}.</p>
                                <div className="mt-6 flex items-center text-black dark:text-white font-bold text-sm bg-gray-100 dark:bg-gray-700 py-2 px-4 rounded-lg w-fit group-hover:bg-yellow-400 group-hover:text-black transition-colors">
                                    <span>Start Learning</span>
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const TutorialPage = () => {
        const text = TUTORIAL_TRANSLATIONS[currentLanguage];

        return (
            <div className="max-w-5xl mx-auto px-4 py-8 animate-fadeIn pb-24">
                <button 
                    onClick={() => setCurrentPage('home')}
                    className="mb-6 flex items-center text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors font-medium"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    {text.back}
                </button>

                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">
                        {text.title} <span className="text-yellow-400">8game.nl</span>
                    </h1>
                    <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                        {text.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {/* Step 1 */}
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl border-2 border-gray-100 dark:border-gray-700 hover:border-yellow-400 transition-all shadow-sm">
                        <div className="w-14 h-14 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center mb-6 text-yellow-600 dark:text-yellow-400">
                            <Layers className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{text.step1Title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            {text.step1Desc}
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl border-2 border-gray-100 dark:border-gray-700 hover:border-yellow-400 transition-all shadow-sm">
                        <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
                            <Sparkles className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{text.step2Title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            {text.step2Desc}
                        </p>
                    </div>

                    {/* Step 3 */}
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl border-2 border-gray-100 dark:border-gray-700 hover:border-yellow-400 transition-all shadow-sm">
                        <div className="w-14 h-14 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center mb-6 text-red-600 dark:text-red-400">
                            <Bookmark className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{text.step3Title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            {text.step3Desc}
                        </p>
                    </div>

                    {/* Step 4 */}
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl border-2 border-gray-100 dark:border-gray-700 hover:border-yellow-400 transition-all shadow-sm">
                        <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-6 text-green-600 dark:text-green-400">
                            <Brain className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{text.step4Title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            {text.step4Desc}
                        </p>
                    </div>
                </div>

                <div className="text-center">
                    <button 
                        onClick={() => setCurrentPage('home')}
                        className="px-10 py-4 bg-yellow-400 text-black text-lg font-black rounded-full hover:bg-yellow-500 transition-transform transform hover:scale-105 shadow-lg flex items-center mx-auto"
                    >
                        <Zap className="w-6 h-6 mr-2" />
                        {text.cta}
                    </button>
                </div>
            </div>
        );
    };

    const SavedPage = () => {
        const [expandedId, setExpandedId] = useState<string | null>(null);

        return (
            <div className="max-w-4xl mx-auto px-4 py-8 animate-fadeIn pb-24">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white flex items-center tracking-tight">
                        <Bookmark className="w-8 h-8 text-yellow-400 mr-3 fill-current" />
                        Saved Phrases
                    </h2>
                    <button 
                        onClick={() => setCurrentPage('home')}
                        className="px-5 py-2 bg-gray-900 text-white rounded-lg text-sm font-bold hover:bg-gray-800 transition-colors"
                    >
                        Back Home
                    </button>
                </div>

                {savedPhrases.length === 0 ? (
                    <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <Bookmark className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">No saved phrases yet</h3>
                        <p className="text-gray-500 mt-2">Browse topics and save phrases to practice them later.</p>
                        <button 
                            onClick={() => setCurrentPage('home')}
                            className="mt-6 px-8 py-3 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-500 transition-colors shadow-sm"
                        >
                            Start Browsing
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {savedPhrases.map((phrase, index) => (
                            <PhraseCard 
                                key={phrase.id} 
                                index={index + 1}
                                phrase={phrase} 
                                isExpanded={expandedId === phrase.id}
                                onToggle={() => setExpandedId(expandedId === phrase.id ? null : phrase.id)}
                                isSaved={true}
                                onSaveToggle={toggleSavePhrase}
                                targetLanguage={currentLanguage}
                            />
                        ))}
                    </div>
                )}
            </div>
        );
    };

    const RandomMixPage = () => {
        const [mixedPhrases, setMixedPhrases] = useState<Phrase[]>([]);
        const [expandedId, setExpandedId] = useState<string | null>(null);
        const [loading, setLoading] = useState(false);

        const generateMix = () => {
            setLoading(true);
            
            // Logic: Pick topics in random order, then pick a random phrase from that topic
            // This ensures variety across categories as requested.
            
            // 1. Get all topic keys
            const topicKeys = Object.keys(TOPIC_DATA);
            
            // 2. Shuffle topic keys
            const shuffledTopics = [...topicKeys].sort(() => 0.5 - Math.random());
            
            const selectedPhrases: Phrase[] = [];
            const targetCount = 8;
            let topicIndex = 0;

            // 3. Round-robin selection until we have 8
            while (selectedPhrases.length < targetCount) {
                const currentTopicKey = shuffledTopics[topicIndex % shuffledTopics.length];
                const topic = TOPIC_DATA[currentTopicKey];
                
                // Get all phrases from this topic
                const allTopicPhrases: Phrase[] = [];
                Object.values(topic.packs).forEach(pack => {
                    allTopicPhrases.push(...pack);
                });

                if (allTopicPhrases.length > 0) {
                    // Pick one random phrase
                    const randomPhrase = allTopicPhrases[Math.floor(Math.random() * allTopicPhrases.length)];
                    // Ensure uniqueness in the selection
                    if (!selectedPhrases.find(p => p.id === randomPhrase.id)) {
                        selectedPhrases.push(randomPhrase);
                    }
                }

                topicIndex++;
                // Safety break if we loop too much (shouldn't happen with valid data)
                if (topicIndex > 100) break;
            }

            setMixedPhrases(selectedPhrases);
            setExpandedId(null);
            setTimeout(() => setLoading(false), 400); // Fake small delay for UX
        };

        useEffect(() => {
            generateMix();
        }, []);

        return (
            <div className="max-w-4xl mx-auto px-4 py-8 animate-fadeIn pb-24">
                 <button 
                    onClick={() => setCurrentPage('home')}
                    className="mb-6 flex items-center text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors font-medium"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Back to Categories
                </button>

                <div className="bg-gray-900 rounded-2xl shadow-md p-8 mb-8 text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex items-center mb-4">
                            <Shuffle className="w-8 h-8 md:w-10 md:h-10 text-yellow-400" />
                            <h2 className="text-3xl font-black ml-4 tracking-tight">Daily Mix</h2>
                        </div>
                        <p className="opacity-80 text-lg font-medium max-w-2xl">
                            A random selection from different categories to test your general knowledge.
                        </p>
                    </div>
                </div>

                <div className="flex justify-end items-center mb-6">
                     <button 
                        onClick={generateMix}
                        disabled={loading}
                        className={`px-5 py-2.5 text-sm font-bold rounded-lg shadow-sm transition-colors flex items-center ${loading ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-yellow-400 text-black hover:bg-yellow-500'}`}
                    >
                        <RotateCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                        Refresh Mix
                    </button>
                </div>

                <div className="space-y-4">
                    {mixedPhrases.map((phrase, index) => (
                        <PhraseCard 
                            key={phrase.id} 
                            index={index + 1}
                            phrase={phrase} 
                            isExpanded={expandedId === phrase.id}
                            onToggle={() => setExpandedId(expandedId === phrase.id ? null : phrase.id)}
                            isSaved={isPhraseSaved(phrase.id)}
                            onSaveToggle={toggleSavePhrase}
                            targetLanguage={currentLanguage}
                        />
                    ))}
                </div>
            </div>
        );
    };

    const TopicPage = ({ topicId }: { topicId: string }) => {
        const topic = TOPIC_DATA[topicId] || TOPIC_DATA.airport;
        
        // Helper to fill packs (ported from original code logic)
        const getFullPack = (topicData: Topic, packNum: number): Phrase[] => {
            const rawPack = topicData.packs[packNum] || [];
            const currentPack = rawPack.slice(0, 8); 
            if (currentPack.length >= 8) return currentPack;

            const universal = [
                { e: "Thank you very much.", s: "Muchas gracias.", n: "Heel erg bedankt.", i: "Grazie mille.", f: "Merci beaucoup.", p: "Dziękuję bardzo.", u: "Дуже дякую." },
                { e: "I don't understand.", s: "No entiendo.", n: "Ik begrijp het niet.", i: "Non capisco.", f: "Je ne comprends pas.", p: "Nie rozumiem.", u: "Я не розумію." },
                { e: "Could you repeat that?", s: "¿Podría repetir eso?", n: "Kunt u dat herhalen?", i: "Può ripetere?", f: "Pouvez-vous répéter ?", p: "Czy możesz powtórzyć?", u: "Можете повторити?" },
                { e: "Do you have a map?", s: "¿Tiene un mapa?", n: "Heeft u een kaart?", i: "Avete una mappa?", f: "Avez-vous une carte ?", p: "Czy masz mapę?", u: "У вас є карта?" },
                { e: "Where is the bathroom?", s: "¿Dónde está el baño?", n: "Waar is het toilet?", i: "Dov'è il bagno?", f: "Où sont les toilettes ?", p: "Gdzie jest łazienka?", u: "Де туалет?" },
                { e: "I need a taxi.", s: "Necesito un taxi.", n: "Ik heb een taxi nodig.", i: "Ho bisogno di un taxi.", f: "J'ai besoin d'un taxi.", p: "Potrzebuję taksówki.", u: "Мені потрібне таксі." },
                { e: "How much does it cost?", s: "¿Cuánto cuesta?", n: "Hoeveel kost het?", i: "Quanto costa?", f: "Combien ça coûte ?", p: "Ile to kosztuje?", u: "Скільки це коштує?" },
                { e: "Can you help me?", s: "¿Puede ayudarme?", n: "Kunt u me helpen?", i: "Può aiutarmi?", f: "Pouvez-vous m'aider ?", p: "Czy możesz mi pomóc?", u: "Можете мені допомогти?" }
            ];

            const offset = (packNum - 1) * 2;
            const needed = 8 - currentPack.length;
            
            // Determine difficulty based on pack number rules
            let fallbackDifficulty: 'Easy' | 'Medium' | 'Hard' = 'Medium';
            if (packNum <= 3) fallbackDifficulty = 'Easy';
            else if (packNum >= 7) fallbackDifficulty = 'Hard';

            const fillers = Array.from({ length: needed }).map((_, i) => {
                const index = (offset + i) % universal.length;
                const fallback = universal[index];
                return {
                    id: `auto-${topicData.id}-${packNum}-${i}`,
                    english: fallback.e,
                    spanish: fallback.s,
                    dutch: fallback.n,
                    italian: fallback.i,
                    french: fallback.f,
                    polish: fallback.p,
                    ukrainian: fallback.u,
                    difficulty: fallbackDifficulty
                };
            });
            return [...currentPack, ...fillers];
        };

        const [packNumber, setPackNumber] = useState(1);
        const [phrases, setPhrases] = useState<Phrase[]>([]);
        const [loading, setLoading] = useState(false);
        const [expandedId, setExpandedId] = useState<string | null>(null);

        useEffect(() => {
            setPhrases(getFullPack(topic, 1));
            setPackNumber(1);
        }, [topic]);

        const loadPack = (targetPack: number) => {
            if (loading) return;
            setLoading(true);
            setTimeout(() => {
                setPhrases(getFullPack(topic, targetPack));
                setPackNumber(targetPack);
                setExpandedId(null);
                setLoading(false);
            }, 500);
        };

        const selectRandomPhrase = () => {
            if (!phrases.length) return;
            const randomIndex = Math.floor(Math.random() * phrases.length);
            const phrase = phrases[randomIndex];
            setExpandedId(phrase.id);

            // Trigger audio
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const utterEnglish = new SpeechSynthesisUtterance(phrase.english);
                utterEnglish.lang = 'en-US';
                
                let targetText = phrase.spanish;
                let targetLangCode = 'es-ES';

                if (currentLanguage === 'nl') {
                    targetText = phrase.dutch;
                    targetLangCode = 'nl-NL';
                } else if (currentLanguage === 'it') {
                    targetText = phrase.italian;
                    targetLangCode = 'it-IT';
                } else if (currentLanguage === 'fr') {
                    targetText = phrase.french;
                    targetLangCode = 'fr-FR';
                } else if (currentLanguage === 'pl') {
                    targetText = phrase.polish;
                    targetLangCode = 'pl-PL';
                } else if (currentLanguage === 'uk') {
                    targetText = phrase.ukrainian;
                    targetLangCode = 'uk-UA';
                }

                const utterTarget = new SpeechSynthesisUtterance(targetText);
                utterTarget.lang = targetLangCode;

                window.speechSynthesis.speak(utterEnglish);
                window.speechSynthesis.speak(utterTarget);
            }
        };

        return (
            <div className="max-w-4xl mx-auto px-4 py-8 animate-fadeIn pb-24">
                <button 
                    onClick={() => setCurrentPage('home')}
                    className="mb-6 flex items-center text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors font-medium"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Back to Categories
                </button>

                <div className={`${topic.color} rounded-2xl shadow-md p-8 mb-8 text-white relative overflow-hidden`}>
                    <div className="relative z-10">
                        <div className="flex items-center mb-4">
                            {getIcon(topic.icon)}
                            <h2 className="text-3xl font-black ml-4 tracking-tight">{topic.title}</h2>
                        </div>
                        <p className="opacity-80 text-lg font-medium max-w-2xl">{topic.description}</p>
                        
                        <div className="mt-6 flex flex-wrap gap-2">
                                {topic.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm font-medium backdrop-blur-sm text-yellow-300">{tag}</span>
                                ))}
                        </div>
                    </div>
                </div>

                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                        <span className="bg-black text-yellow-400 px-3 py-1 rounded-md text-sm font-bold uppercase tracking-wider">
                            Pack {packNumber}
                        </span>
                    </h3>
                    <div className="flex items-center space-x-3">
                        <button 
                            onClick={selectRandomPhrase}
                            className="px-5 py-2.5 bg-gray-800 text-white text-sm font-bold rounded-lg shadow-sm transition-colors hover:bg-gray-900 flex items-center"
                        >
                            <Dice5 className="w-4 h-4 mr-2" />
                            Random
                        </button>
                        <button 
                            onClick={() => loadPack(packNumber + 1)}
                            disabled={loading || packNumber >= 8}
                            className={`px-5 py-2.5 text-sm font-bold rounded-lg shadow-sm transition-colors flex items-center ${loading || packNumber >= 8 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-yellow-400 text-black hover:bg-yellow-500'}`}
                        >
                            {loading ? <RotateCw className="w-4 h-4 mr-2 animate-spin" /> : <RotateCw className="w-4 h-4 mr-2" />}
                            {packNumber >= 8 ? 'Max Reached' : 'Next pack'}
                        </button>
                    </div>
                </div>

                <div className="space-y-4">
                    {phrases.map((phrase, index) => (
                        <PhraseCard 
                            key={phrase.id} 
                            index={index + 1}
                            phrase={phrase} 
                            isExpanded={expandedId === phrase.id}
                            onToggle={() => setExpandedId(expandedId === phrase.id ? null : phrase.id)}
                            isSaved={isPhraseSaved(phrase.id)}
                            onSaveToggle={toggleSavePhrase}
                            targetLanguage={currentLanguage}
                        />
                    ))}
                </div>

                <div className="mt-12 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Jump to Pack</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                            <button
                                key={num}
                                onClick={() => loadPack(num)}
                                disabled={loading}
                                className={`px-4 py-3 rounded-lg text-sm font-bold transition-all duration-200 
                                    ${packNumber === num 
                                        ? 'bg-yellow-400 text-black shadow-md transform scale-105' 
                                        : 'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 hover:text-black dark:hover:text-white border border-gray-200 dark:border-gray-600'
                                    } ${loading ? 'opacity-50 cursor-wait' : ''}`}
                            >
                                {loading && packNumber === num ? <RotateCw className="w-3 h-3 animate-spin inline mr-1" /> : null}
                                Pack {num}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        );
    };

    const renderContent = () => {
        if (currentPage === 'home') return <HomePage />;
        if (currentPage === 'saved') return <SavedPage />;
        if (currentPage === 'random-mix') return <RandomMixPage />;
        if (currentPage === 'tutorial') return <TutorialPage />;
        if (TOPIC_DATA[currentPage]) return <TopicPage topicId={currentPage} />;
        return <HomePage />;
    };

    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors duration-200 font-sans">
            <Header 
                onNavigate={setCurrentPage} 
                currentPage={currentPage} 
                currentLanguage={currentLanguage}
                onLanguageChange={setCurrentLanguage}
                savedCount={savedPhrases.length}
            />
            <main className="flex-grow">
                {renderContent()}
            </main>
            <ChatBot targetLanguage={currentLanguage} />
            <footer className="bg-gray-50 dark:bg-gray-900 py-8 border-t border-gray-200 dark:border-gray-800">
                <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 dark:text-gray-500 text-sm font-medium">
                    <p>&copy; 2023 8game.nl. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default App;