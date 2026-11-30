import type { LocalAITool, OfficeProduct, Program } from '@/lib/types';

// Fallback channel programs, shown when Supabase is not connected
export const MOCK_PROGRAMS: Program[] = [
    {
        id: 1,
        title: 'Yosh Avlod Helper Tool',
        description: 'Avtomatlashtirish va ish jarayonini optimallashtirish uchun yordamchi dastur.',
        download_url: '#',
        version: 'v1.2.0',
        created_at: new Date().toISOString(),
    },
    {
        id: 2,
        title: "O'quv To'plami 2024",
        description: "Bizning eng yangi video darslarimiz uchun to'liq manbalar to'plami.",
        download_url: '#',
        version: 'v2.0.1',
        created_at: new Date().toISOString(),
    },
];

// Local AI tools tab
export const LOCAL_AI_TOOLS: LocalAITool[] = [
    {
        id: 'ollama',
        title: 'Ollama',
        description: {
            uz: "Llama 3, Mistral, Qwen2.5 va boshqa eng ilg'or ochiq kodli model turlarini shaxsiy kompyuteringizda (CPU/GPU) osongina ishga tushirish uchun eng mashhur terminal vositasi.",
            en: 'The most popular CLI tool to run Llama 3, Mistral, Qwen 2.5 and open-source LLMs locally on CPU and GPU.',
            ru: 'Популярный терминальный инструмент для удобного локального запуска Llama 3, Mistral, Qwen и других моделей на CPU/GPU.'
        },
        url: 'https://ollama.com/',
        tag: 'Local Engine',
        category: 'Engine',
        accentColor: '#38bdf8'
    },
    {
        id: 'lmstudio',
        title: 'LM Studio',
        description: {
            uz: "Hugging Face-dagi har qanday modelni osongina yuklab olish, sozlash va chiroyli grafik interfeys (GUI) orqali chat shaklida ishlatish uchun qulay va kuchli desktop ilova.",
            en: 'Discover, download, and run local LLMs offline with a beautiful desktop GUI interface.',
            ru: 'Удобное десктопное приложение для загрузки и использования любых моделей с Hugging Face через графический интерфейс.'
        },
        url: 'https://lmstudio.ai/',
        tag: 'Desktop GUI',
        category: 'GUI',
        accentColor: '#a855f7'
    },
    {
        id: 'anythingllm',
        title: 'AnythingLLM',
        description: {
            uz: "Fayllaringiz va hujjatlaringiz bilan local RAG (tahlil) tizimini o'rnatish uchun ideal all-in-one yordamchi. Istalgan local yoki tashqi modelga ulanadi.",
            en: 'All-in-one desktop & enterprise AI tool for local document RAG, AI agents, and private workspace chat.',
            ru: 'Универсальный инструмент для локального RAG анализа документов и персональных AI агентов без утечки данных.'
        },
        url: 'https://anythingllm.com/',
        tag: 'AI Agent & RAG',
        category: 'Suite',
        accentColor: '#10b981'
    },
    {
        id: 'openwebui',
        title: 'Open WebUI',
        description: {
            uz: "Ollama, LM Studio va OpenAI formatidagi barcha API ulanishlar uchun yaratilgan, ChatGPT interfeysiga juda o'xshash bo'lgan eng boy funksiyali ochiq kodli veb-interfeys.",
            en: 'User-friendly, ChatGPT-like self-hosted web UI designed for Ollama and OpenAI-compatible backends.',
            ru: 'Полнофункциональный веб-интерфейс в стиле ChatGPT для работы с Ollama, LM Studio и локальными серверами.'
        },
        url: 'https://github.com/open-webui/open-webui',
        tag: 'Web GUI',
        category: 'GUI',
        accentColor: '#f43f5e'
    },
    {
        id: 'huggingface',
        title: 'Hugging Face',
        description: {
            uz: "Dunyodagi eng yirik ochiq kodli AI hamjamiyati platformasi. Millionlab modellar (GGUF, Safetensors), datasetlar va AI dasturlar manbayi.",
            en: 'The leading open-source platform hosting millions of pre-trained models (GGUF), datasets, and AI applications.',
            ru: 'Крупнейшая платформа открытого ИИ сообщества с миллионами моделей (GGUF), датасетов и приложений.'
        },
        url: 'https://huggingface.co/',
        tag: 'Model Platform',
        category: 'Hub',
        accentColor: '#eab308'
    }
];

// Microsoft Office tab
export const OFFICE_PRODUCTS: OfficeProduct[] = [
    {
        id: 'office-365',
        title: 'Microsoft Office 365 ProPlus',
        description: {
            uz: "Bulutga asoslangan, eng so'nggi funksiyalar va doimiy yangilanishlarga ega Microsoft Office-ning to'liq paketi (Word, Excel, PowerPoint, Outlook va boshqalar).",
            en: 'Complete Microsoft Office suite featuring cloud capabilities, regular feature updates, Word, Excel, and PowerPoint.',
            ru: 'Полный пакет Microsoft Office с облачными функциями, регулярными обновлениями и поддержкой всех новейших возможностей.'
        },
        downloadUrl: 'https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/en-us/O365ProPlusRetail.img',
        version: 'Subscription / Full Retail',
        size: '~4.8 GB',
        accentColor: '#D83B01'
    },
    {
        id: 'office-2024',
        title: 'Microsoft Office 2024 Professional Plus',
        description: {
            uz: "Yaqinda taqdim etilgan, so'nggi dizayn va AI optimallashtirishlariga ega, bir martalik litsenziyali eng yangi Office to'plami.",
            en: 'The newest perpetual Office release with redesigned modern UI and enhanced performance improvements.',
            ru: 'Новейший бессрочный выпуск Office с современным интерфейсом и повышенной производительностью.'
        },
        downloadUrl: 'https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/en-us/ProPlus2024Retail.img',
        version: 'LTSC / Retail v2024',
        size: '~4.7 GB',
        accentColor: '#E04F5F'
    },
    {
        id: 'office-2021',
        title: 'Microsoft Office 2021 Professional Plus',
        description: {
            uz: "Barqaror va ishonchli, eng ommabop ofis ishlari va taqdimotlar tayyorlash uchun optimal tanlov bo'lgan versiya.",
            en: 'Highly stable and widely adopted release, optimal for daily productivity and presentations.',
            ru: 'Стабильная и надежная версия, идеальный выбор для офисной работы, аналитики и создания презентаций.'
        },
        downloadUrl: 'https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/en-us/ProPlus2021Retail.img',
        version: 'Retail v2021',
        size: '~4.6 GB',
        accentColor: '#EA4335'
    },
    {
        id: 'office-2019',
        title: 'Microsoft Office 2019 Professional Plus',
        description: {
            uz: "Klassik interfeysga ega, o'rta toifadagi noutbuk va kompyuterlar uchun eng yaxshi ish samaradorligini ta'minlovchi barqaror versiya.",
            en: 'Classic desktop interface with excellent compatibility on mid-range laptops and PCs.',
            ru: 'Классический интерфейс с превосходной совместимостью для ПК и ноутбуков средней мощности.'
        },
        downloadUrl: 'https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/en-us/ProPlus2019Retail.img',
        version: 'Retail v2019',
        size: '~3.5 GB',
        accentColor: '#FBBC05'
    },
    {
        id: 'office-2016',
        title: 'Microsoft Office 2016 Professional Plus',
        description: {
            uz: "Eski va resurslari cheklangan past ko'rsatkichli kompyuterlarda ham juda tez ishlovchi, eng barqaror klassik ofis to'plami.",
            en: 'Ultra-fast and lightweight classic suite, runs smoothly even on older legacy systems.',
            ru: 'Легкий и быстрый классический офисный пакет, отлично работающий даже на старых и слабых ПК.'
        },
        downloadUrl: 'https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/en-us/ProPlusRetail.img',
        version: 'Retail v2016',
        size: '~3.2 GB',
        accentColor: '#34A853'
    }
];
