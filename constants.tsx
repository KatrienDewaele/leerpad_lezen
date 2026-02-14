
import { VocabularyItem, StepData } from './types';

export const VOCABULARY: VocabularyItem[] = [
  { french: "un chef cuisinier", dutch: "(top)kok", definition: "Une personne qui prépare des plats et dirige une cuisine." },
  { french: "la citoyenneté", dutch: "burgerschap", definition: "Le fait de participer à la société et d’aider les autres." },
  { french: "rassembler", dutch: "samenbrengen", definition: "Mettre des personnes ensemble." },
  { french: "un outil", dutch: "een middel", definition: "Quelque chose qui aide à faire quelque chose." },
  { french: "une saison", dutch: "een seizoen", definition: "Une période de l’année (été, hiver…)." },
  { french: "le terroir", dutch: "streek / regio", definition: "La région d’où viennent les produits." },
  { french: "soutenir", dutch: "steunen", definition: "Aider quelqu’un ou quelque chose." },
  { french: "importer", dutch: "invoeren", definition: "Faire venir des produits d’un autre pays." },
  { french: "des personnes vulnérables", dutch: "kwetsbare mensen", definition: "Des personnes qui ont des difficultés dans la vie." },
  { french: "vulnérables", dutch: "kwetsbaar", definition: "Fragile, qui peut être facilement blessé ou touché." },
  { french: "atteint de", dutch: "lijdend aan", definition: "Qui a une maladie ou un problème." },
  { french: "atteintes", dutch: "lijdend aan", definition: "Qui ont une maladie ou un problème (au pluriel)." },
  { french: "un réfugié", dutch: "een vluchteling", definition: "Une personne qui a dû quitter son pays." },
  { french: "réfugiés", dutch: "vluchtelingen", definition: "Des personnes qui ont dû quitter leur pays." },
  { french: "un demandeur d’asile", dutch: "asielzoeker", definition: "Une personne qui demande protection dans un autre pays." },
  { french: "offrir", dutch: "aanbieden", definition: "Donner quelque chose gratuitement." },
  { french: "un sans-abri", dutch: "daklose", definition: "Une personne sans maison." },
  { french: "sans-abri", dutch: "dakloze", definition: "Une personne qui n'a pas de maison." },
  { french: "se parler", dutch: "met elkaar praten", definition: "Parler ensemble." },
  { french: "un ingrédient", dutch: "ingrediënt", definition: "Un élément pour préparer un plat." },
  { french: "remplacer", dutch: "vervangen", definition: "Mettre autre chose à la place." },
  { french: "guérir", dutch: "genezen", definition: "Aller mieux après une blessure ou un problème." },
  { french: "un traumatisme", dutch: "trauma", definition: "Une blessure psychologique du passé." },
  { french: "un souvenir", dutch: "een herinnering", definition: "Une image ou une émotion du passé." },
  { french: "partager", dutch: "delen", definition: "Donner une partie de ce que l’on a." },
  { french: "ne pas laisser de côté", dutch: "niemand uitsluiten", definition: "Ne pas oublier ou exclure des personnes." },
  { french: "la mâche", dutch: "veldsla", definition: "Une sorte de petite salade verte." },
  { french: "agrumes", dutch: "citrusvruchten", definition: "Des fruits comme les citrons, les oranges ou les mandarines." },
  { french: "la courge butternut", dutch: "flespompoen", definition: "Un légume d'automne orange en forme de poire." },
  { french: "la saveur", dutch: "de smaak", definition: "Le goût particulier d'un aliment." },
  { french: "betteraves", dutch: "bietjes", definition: "Des légumes racines de couleur rouge foncé." },
];

export const STEPS: StepData[] = [
  {
    id: 1,
    title: "Mots-clés",
    type: 'vocab',
  },
  {
    id: 2,
    title: "Qui est Seppe Nobels ?",
    type: 'reading',
    content: "Seppe Nobels est un célèbre chef cuisinier belge qui a longtemps travaillé au restaurant Graanmarkt 13 à Anvers. En 2024, il a reçu le Prix Citoyenneté. Ce prix n'est pas pour sa technique de cuisine, mais pour son rôle de « Chef Rassembleur ». Seppe pense que la cuisine est un outil politique et social pour connecter les gens entre eux.",
    questions: [
      {
        id: "q2-1",
        text: "Pourquoi Seppe Nobels a-t-il reçu le Prix Citoyenneté ?",
        options: ["Parce qu'il a inventé une nouvelle technique de cuisson", "Pour son action sociale et son rôle de 'Chef Rassembleur'", "Parce qu'il a le restaurant le plus cher de Belgique"],
        correctIndex: 1,
        feedback: { 
          correct: "Exact ! Le prix récompense son engagement pour la société et sa capacité à rassembler les gens.",
          incorrectByOption: [
            "Non, le texte précise bien que le prix n'est PAS pour sa technique.",
            "C'est la bonne réponse !",
            "Ce n'est pas mentionné et ce n'est pas l'objectif de Seppe."
          ]
        },
        hint: "Relisez la phrase qui commence par 'Ce prix n'est pas pour...'"
      },
      {
        id: "q2-2",
        text: "Selon Seppe, qu'est-ce que la cuisine permet de faire ?",
        options: ["Gagner beaucoup de prix internationaux", "Cacher les problèmes politiques", "Connecter les gens entre eux"],
        correctIndex: 2,
        feedback: { 
          correct: "Parfait ! Il voit la cuisine comme un moyen de créer des liens sociaux.",
          incorrectByOption: [
            "Il gagne des prix, mais ce n'est pas son objectif principal.",
            "Au contraire, il utilise la cuisine comme un outil politique positif.",
            "Exactement ! C'est sa vision du métier."
          ]
        },
        hint: "Regardez la toute dernière phrase du paragraphe."
      }
    ]
  },
  {
    id: 3,
    title: "Une philosophie naturelle",
    type: 'reading',
    content: "Pour Seppe, la nourriture est une forme d'intimité. Il explique que nous devons faire attention à ce que nous mangeons. Sa cuisine suit des principes simples. D’abord le respect des saisons : il utilise des légumes qui poussent au moment présent. Par exemple, il sert de la mâche en hiver pour le fer, et des agrumes en été pour les vitamines. Deuxième principe simple : le terroir local. Il privilégie les produits de sa région et soutient l'agriculture locale au lieu d'importer des produits lointains comme le quinoa ou le riz. Finalement, il n'aime pas suivre les vieilles règles de la cuisine classique si elles ne sont pas logiques pour lui.",
    questions: [
      {
        id: "q3-1",
        text: "Que signifie 'le respect des saisons' pour Seppe ?",
        options: ["Changer de décoration chaque saison", "Utiliser des légumes qui poussent naturellement au moment présent", "Importer des fruits tropicaux toute l'année"],
        correctIndex: 1,
        feedback: { 
          correct: "Bravo ! Il s'adapte au cycle de la nature pour choisir ses ingrédients.",
          incorrectByOption: [
            "Non, il s'agit ici de l'alimentation, pas de la décoration.",
            "Manger ce que la terre nous offre maintenant.",
            "Non, l'importation est justement ce qu'il essaie d'éviter."
          ]
        },
        hint: "Cherchez l'expression 'moment présent' dans le texte."
      },
      {
        id: "q3-2",
        text: "Pourquoi Seppe refuse-t-il d'utiliser du quinoa ou du riz ?",
        options: ["Parce qu'il n'aime pas le goût de ces produits", "Parce que ces produits viennent de trop loin (importation)", "Parce que c'est trop difficile à cuisiner"],
        correctIndex: 1,
        feedback: { 
          correct: "Correct ! Il préfère utiliser ce qui pousse dans son propre terroir pour aider les agriculteurs locaux.",
          incorrectByOption: [
            "Il n'est pas question de goût ici, mais d'origine des produits.",
            "Il privilégie le circuit court et le terroir local.",
            "Non, Seppe est un chef cuisinier, il sait comment tout cuisiner !"
          ]
        },
        hint: "Cherchez le verbe 'importer' à la fin du texte."
      }
    ]
  },
  {
    id: 4,
    title: "Des projets sociaux innovants",
    type: 'reading',
    content: "Seppe Nobels utilise ses restaurants pour donner une place aux personnes vulnérables dans la société. Ainsi, il a ouvert le Restaurant Misverstand avec Dieter Coppens pour faire travailler des personnes atteintes de démence précoce. Il y a aussi Instroom Academy à Anvers et 't Gasthuis à Malines où il forme des réfugiés et des demandeurs d’asile aux métiers de la restauration. En plus, dans son restaurant à Malines, il offre des repas gratuits chaque midi aux sans-abri et aux personnes pauvres. Il ne demande pas de papiers ou de preuves de pauvreté; il veut simplement que les gens se parlent et s'écoutent.",
    questions: [
      {
        id: "q4-1",
        text: "Qui travaille avec Seppe au Restaurant Misverstand ?",
        options: ["Uniquement des chefs étoilés", "Des personnes atteintes de démence précoce", "Seulement des sans-abri"],
        correctIndex: 1,
        feedback: { 
          correct: "Très bien ! C'est un projet unique pour intégrer ces personnes dans le monde du travail.",
          incorrectByOption: [
            "Non, ce restaurant a une mission sociale spécifique.",
            "C'est le but de ce projet avec Dieter Coppens.",
            "Non, les sans-abri reçoivent des repas gratuits à Malines, mais ici nous parlons d'emploi."
          ]
        },
        hint: "Cherchez le nom 'Restaurant Misverstand' dans le texte."
      },
      {
        id: "q4-2",
        text: "Quelle est la condition pour recevoir un repas gratuit à Malines ?",
        options: ["Il faut montrer ses papiers d'identité", "Il faut prouver que l'on est pauvre", "Il n'y a aucune condition, il suffit de venir"],
        correctIndex: 2,
        feedback: { 
          correct: "Parfait ! Seppe veut que l'accès soit libre pour favoriser le dialogue entre les gens.",
          incorrectByOption: [
            "Faux, le texte dit explicitement qu'il ne demande pas de papiers.",
            "Non, aucune preuve n'est demandée.",
            "Il veut briser les barrières."
          ]
        },
        hint: "Relisez la phrase qui commence par 'Il ne demande pas de...'"
      }
    ]
  },
  {
    id: 5,
    title: "La « Nouvelle Cuisine Belge » et la migration",
    type: 'reading',
    content: "Seppe mélange les traditions des réfugiés avec les produits belges. Il appelle cela la 'nouvelle cuisine belge'. Ainsi il adapte les recettes. Si un stagiaire afghan ou érythréen veut cuisiner un plat de son pays, Seppe l'aide à trouver un ingrédient local qui ressemble à l'ingrédient d'origine. Par exemple, il remplace le manioc par de la courge butternut cultivée près de Malines. Pour Seppe, la saveur qui le définit le mieux est l'eau. Pourquoi? Parce que l'eau est partout (dans les aliments et dans le corps humain) et elle relie tout le monde, peu importe le pays d'origine. Seppe aime aussi donner des messages politiques. Il dit souvent : « Il n'existe pas de saveurs illégales ». Pour lui, la migration est un mouvement normal des êtres humains depuis toujours. Il veut que ses stagiaires se sentent 'légaux' et respectés grâce à leur travail en cuisine.",
    questions: [
      {
        id: "q5-1",
        text: "Comment Seppe définit-il la 'nouvelle cuisine belge' ?",
        options: ["Comme un mélange entre les traditions étrangères et les produits locaux belges", "Comme une cuisine où on n'utilise que des frites", "Comme une cuisine sans aucun produit étranger"],
        correctIndex: 0,
        feedback: { 
          correct: "Bravo ! Il crée un lien entre la culture des stagiaires et notre terroir.",
          incorrectByOption: [
            "C'est une cuisine de fusion sociale.",
            "Non, c'est bien plus raffiné que cela !",
            "C'est le contraire : il garde les traditions étrangères mais adapte les produits."
          ]
        },
        hint: "Regardez la première phrase de ce paragraphe."
      },
      {
        id: "q5-2",
        text: "Pourquoi Seppe dit-il que 'l'eau' définit le mieux sa cuisine ?",
        options: ["Parce qu'il cuisine surtout des soupes", "Parce que l'eau est gratuite pour tout le monde", "Parce que l'eau est présente partout et relie tous les êtres humains"],
        correctIndex: 2,
        feedback: { 
          correct: "Très bien ! C'est un symbole fort de l'égalité entre tous les humains.",
          incorrectByOption: [
            "Non, ce n'est pas la raison donnée dans le texte.",
            "Non, ce n'est pas la raison donnée dans le texte.",
            "L'eau traverse toutes les frontières."
          ]
        },
        hint: "Regardez l'explication entre parenthèses après le mot 'eau'."
      }
    ]
  },
  {
    id: 6,
    title: "Guérir les traumatismes par la cuisine",
    type: 'reading',
    content: "La cuisine de Seppe Nobels aide aussi à soigner les blessures du passé. C’était le cas pour deux stagiaires syriens (un Kurde et un Arabe) qui travaillaient dans la cuisine de Seppe et qui ne s'aimaient pas à cause de la guerre. En les faisant cuisiner ensemble une plante appelée Mloukhieh, il a réussi à les transformer en meilleurs amis. Autre exemple : une stagiaire ne pouvait pas cuisiner de betteraves rouges car la couleur lui rappelait le sang de la guerre. Au lieu d'interdire ce légume, Seppe l'aide à travailler avec les autres stagiaires pour transformer ce souvenir triste en un nouveau plat positif.",
    questions: [
      {
        id: "q6-1",
        text: "Comment Seppe a-t-il aidé les deux stagiaires syriens à faire la paix ?",
        options: ["En leur demandant d'arrêter de parler de politique", "En les faisant cuisiner ensemble un plat traditionnel", "En les changeant de restaurant pour qu'ils ne se voient plus"],
        correctIndex: 1,
        feedback: { 
          correct: "Exact ! Le travail d'équipe en cuisine a permis de briser les préjugés.",
          incorrectByOption: [
            "Non, la parole ne suffisait pas, il fallait une action commune.",
            "C'est la force du partage culinaire.",
            "Au contraire, il les a forcés à collaborer."
          ]
        },
        hint: "Cherchez le nom de la plante 'Mloukhieh' dans le texte."
      },
      {
        id: "q6-2",
        text: "Quelle était la technique de Seppe pour aider la stagiaire qui avait peur des betteraves ?",
        options: ["Supprimer les betteraves de la carte du restaurant", "L'obliger à manger des betteraves tous les jours", "Travailler en groupe pour transformer ce mauvais souvenir en plat positif"],
        correctIndex: 2,
        feedback: { 
          correct: "C'est ça ! Il utilise la créativité du groupe pour soigner les traumatismes individuels.",
          incorrectByOption: [
            "Non, Seppe préfère affronter le problème de manière créative.",
            "Non, ce serait trop brutal et pas du tout pédagogique.",
            "C'est une démarche de guérison par l'art culinaire."
          ]
        },
        hint: "Regardez la toute dernière phrase de la section."
      }
    ]
  },
  {
    id: 7,
    title: "La citoyenneté en action",
    type: 'reading',
    content: "Pour Seppe, être un citoyen signifie partager ce que l'on possède (ses connaissances, son temps, sa cuisine) pour que personne ne soit laissé de côté. Il dit : « Je ne peux rien changer tout seul. Pour cela, nous devons être nombreux. »",
    questions: [
      {
        id: "q7-1",
        text: "Selon Seppe, que doit partager un bon citoyen ?",
        options: ["Seulement de l'argent", "Ses connaissances, son temps et son savoir-faire", "Uniquement ses secrets de cuisine"],
        correctIndex: 1,
        feedback: { 
          correct: "Tout à fait ! La citoyenneté pour lui, c'est l'engagement humain total.",
          incorrectByOption: [
            "Non, c'est beaucoup plus profond que le simple aspect financier.",
            "C'est un don de soi.",
            "C'est une partie, mais il inclut aussi le temps et les connaissances."
          ]
        },
        hint: "Regardez les éléments cités entre parenthèses."
      },
      {
        id: "q7-2",
        text: "Pourquoi Seppe dit-il 'nous devons être nombreux' ?",
        options: ["Parce qu'il veut ouvrir 100 restaurants", "Parce que le changement social nécessite la force du collectif", "Parce que sa cuisine est trop grande pour une seule personne"],
        correctIndex: 1,
        feedback: { 
          correct: "Bravo ! Il croit en la puissance du groupe pour transformer la société.",
          incorrectByOption: [
            "Non, il ne parle pas ici de commerce.",
            "C'est son message final sur la solidarité.",
            "C'est une interprétation trop littérale, le sens est social."
          ]
        },
        hint: "Pensez au mot 'changer' dans la citation."
      }
    ]
  },
  {
    id: 8,
    title: "Synthèse",
    type: 'video',
    videoUrl: "https://youtu.be/vPcllAN7gTg",
    audioUrl: "https://drive.google.com/file/d/12Yx9Z34qL9SECv4z4lIbxpil1J5rCLIn/view?usp=drive_link"
  },
  {
    id: 9,
    title: "Texte Intégral",
    type: 'final',
    content: `
      <h2 class="text-3xl font-black mb-6">Seppe Nobels : La cuisine au service de l'humanité</h2>
      
      <p class="font-bold text-xl mb-4">Qui est Seppe Nobels ?</p>
      <p class="mb-6">Seppe Nobels est un célèbre chef cuisinier belge qui a longtemps travaillé au restaurant Graanmarkt 13 à Anvers. En 2024, il a reçu le Prix Citoyenneté. Ce prix n'est pas pour sa technique de cuisine, mais pour son rôle de « Chef Rassembleur ». Seppe pense que la cuisine est un outil politique et social pour connecter les gens entre eux.</p>
      
      <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000&auto=format&fit=crop" class="w-full rounded-2xl shadow-lg mb-8" alt="Seppe Nobels et son équipe en cuisine" />

      <p class="font-bold text-xl mb-4">Une philosophie basée sur la nature</p>
      <p class="mb-6">Pour Seppe, la nourriture est une forme d'intimité. Il explique que nous devons faire attention à ce que nous mangeons. Sa cuisine suit des principes simples. D’abord le respect des saisons : il utilise des légumes qui poussent au moment présent. Par exemple, il sert de la mâche en hiver pour le fer, et des agrumes en été pour les vitamines. Deuxième principe simple : le terroir local. Il privilégie les produits de sa région et soutient l'agriculture locale au lieu d'importer des produits lointains comme le quinoa ou le riz. Finalement, il n'aime pas suivre les vieilles règles de la cuisine classique si elles ne sont pas logiques pour lui.</p>
      
      <img src="https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=1000&auto=format&fit=crop" class="w-full rounded-2xl shadow-lg mb-8" alt="Enseigne néon : It's not about how you look, it's about how you cook - Seppe Nobels" />

      <p class="font-bold text-xl mb-4">Des projets sociaux innovants</p>
      <p class="mb-6">Seppe Nobels utilise ses restaurants pour donner une place aux personnes vulnérables dans la société. Ainsi, il a ouvert le Restaurant Misverstand avec Dieter Coppens pour faire travailler des personnes atteintes de démence précoce.</p>
      
      <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop" class="w-full rounded-2xl shadow-lg mb-8" alt="L'équipe du Restaurant Misverstand au complet" />

      <p class="mb-6">Il y a aussi Instroom Academy à Anvers et 't Gasthuis à Malines où il forme des réfugiés et des demandeurs d’asile aux métiers de la restauration. En plus, dans son restaurant à Malines, il offre des repas gratuits chaque midi aux sans-abri et aux personnes pauvres. Il ne demande pas de papiers ou de preuves de pauvreté; il veut simplement que les gens se parlent et s'écoutent.</p>
      
      <p class="font-bold text-xl mb-4">La « Nouvelle Cuisine Belge » et la migration</p>
      <p class="mb-6">Seppe mélange les traditions des réfugiés avec les produits belges. Il appelle cela la "nouvelle cuisine belge". Ainsi il adapte les recettes. Si un stagiaire afghan ou érythréen veut cuisiner un plat de son pays, Seppe l'aide à trouver un ingrédient local qui ressemble à l'ingrédient d'origine. Par exemple, il remplace le manioc par de la courge butternut cultivée près de Malines. Pour Seppe, la saveur qui le définit le mieux est l'eau. Parce que l'eau est partout et elle relie tout le monde. Il veut que ses stagiaires se sentent "légaux" et respectés grâce à leur travail en cuisine. Seppe aime aussi donner des messages politiques. Il dit souvent : « Il n'existe pas de saveurs illégales ». Pour lui, la migration est un mouvement normal des êtres humains depuis toujours.</p>
      
      <p class="font-bold text-xl mb-4">Guérir les traumatismes par la cuisine</p>
      <p class="mb-6">La cuisine de Seppe Nobels aide aussi à soigner les blessures du passé. C’était le cas pour deux stagiaires syriens qui ne s'aimaient pas à cause de la guerre. En les faisant cuisiner ensemble, il a réussi à les transformer en meilleurs amis. Une autre stagiaire ne pouvait pas cuisiner de betteraves rouges car la couleur lui rappelait le sang de la guerre. Seppe l'a aidée à transformer ce souvenir triste en un nouveau plat positif.</p>
      
      <p class="font-bold text-xl mb-4">La citoyenneté en action</p>
      <p class="mb-6">Pour Seppe, être un citoyen signifie partager ce que l'on possède pour que personne ne soit laissé de côté. Il dit : « Je ne peux rien changer tout seul. Pour cela, nous devons être nombreux. »</p>
    `
  }
];
