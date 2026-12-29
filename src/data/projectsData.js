import VintagoMobile from "../assets/img/Vintago_mobile.PNG";
import VintagoDesktop from "../assets/img/Vintago_desktop.PNG";
import RestaurantMobile from "../assets/img/Restaurant_mobile.PNG";
import RestaurantDesktop from "../assets/img/Restaurant_desktop.PNG";
import RecettesMobile from "../assets/img/Recettes_mobile.PNG";
import RecettesDesktop from "../assets/img/Recettes_desktop.PNG";
import SymfonyShopMobile from "../assets/img/SymfonyShop_mobile.PNG";
import SymfonyShopDesktop from "../assets/img/SymfonyShop_desktop.PNG";
import BookeoMobile from "../assets/img/Bookeo_mobile.PNG";
import BookeoDesktop from "../assets/img/Bookeo_desktop.PNG";
import KasaMobile from "../assets/img/Kasa_mobile.png";
import KasaDesktop from "../assets/img/Kasa_desktop.jpg";
import AbricotMobile from "../assets/img/Abricot_mobile.png";
import AbricotDesktop from "../assets/img/Abricot_desktop.jpg";
import SportSeeDesktop from "../assets/img/SportSee_desktop.jpg";
import SportSeeMobile from "../assets/img/SportSee_mobile.png";
import TomTrocDesktop from "../assets/img/TomTroc_desktop.jpg";
import TomTrocMobile from "../assets/img/TomTroc_mobile.png";
import SpaDesktop from "../assets/img/SPA_desktop.jpg";
import HunimalisSiteDesktop from "../assets/img/Hunimalis_site_desktop.jpg";
import HunimalisAppDesktop from "../assets/img/Hunimalis_app_desktop.jpg";

const projectsData = [
  {
    stack: "pro",
    imageMobile: SpaDesktop,
    imageDesktop: SpaDesktop,
    title: "CMS Hunimalis et SPA Annecy-Marlioz",
    tags: ["PHP", "Symfony", "Doctrine", "EasyAdmin", "Twig", "Bootstrap"],
    description: "Plateforme de création de sites pour les professionnels et refuges animaliers : pages, actualités, événements, animaux à adopter, galeries, formulaires sur mesure et thèmes, pour plusieurs sites avec une seule application. Développé en autonomie, du back-end au front-end, ce CMS a servi à créer le site de la SPA d’Annecy-Marlioz.",
    liveLink: "https://spa-annecy-marlioz.fr/",
  },
  {
    stack: "pro",
    imageMobile: HunimalisAppDesktop,
    imageDesktop: HunimalisAppDesktop,
    title: "Application Hunimalis Pro",
    tags: ["PHP", "JavaScript", "HTML", "CSS"],
    description: "Logiciel de gestion tout-en-un pour les professionnels du monde animalier : agenda, rendez-vous en ligne, fichier clients et animaux, caisse, facturation et registres légaux. Développeur full stack au sein de l’équipe, j’ai pris en charge de nombreux tickets : corrections de bugs, évolutions et refonte d’une partie de l’application.",
    liveLink: "https://www.hunimalis.com/fr/pro",
  },
  {
    stack: "pro",
    imageMobile: HunimalisSiteDesktop,
    imageDesktop: HunimalisSiteDesktop,
    title: "Site public Hunimalis",
    tags: ["PHP", "Symfony", "JavaScript", "Bootstrap"],
    description: "Plateforme grand public pour trouver un professionnel animalier près de chez soi (toiletteur, éducateur, vétérinaire, pet-sitter…) et prendre rendez-vous en ligne. Développeur full stack au sein de l’équipe, j’ai pris en charge de nombreux tickets : corrections de bugs, évolutions et refonte d’une partie du site.",
    liveLink: "https://www.hunimalis.com/fr/",
  },
  {
    stack: "js",
    imageMobile: KasaMobile,
    imageDesktop: KasaDesktop,
    title: "Kasa",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Express", "SQLite"],
    description: "Application de location de logements : consultation des annonces, favoris, messagerie et ajout de logements. Front-end Next.js connecté à une API Express fournie par OpenClassrooms.",
    liveLink: "https://kasa.alexandredelapierre.fr/",
    codeLink: "https://github.com/AlexDelapierre/kasa-frontend",
  },
  {
    stack: "js",
    imageMobile: AbricotMobile,
    imageDesktop: AbricotDesktop,
    title: "Abricot",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "API Gemini"],
    description: "Gestion de projets en équipe : tâches en liste ou en Kanban, commentaires et génération de tâches par IA. Front-end Next.js réalisé à partir d’une API fournie par OpenClassrooms.",
    liveLink: "https://abricot.alexandredelapierre.fr/",
    codeLink: "https://github.com/AlexDelapierre/Abricot",
  },
  {
    stack: "js",
    imageMobile: SportSeeMobile,
    imageDesktop: SportSeeDesktop,
    title: "SportSee",
    tags: ["React", "React Router", "TypeScript", "Tailwind CSS", "Recharts"],
    description: "Tableau de bord sportif : profil du coureur, distances et fréquence cardiaque en graphiques. Front-end React connecté à une API fournie par OpenClassrooms.",
    liveLink: "https://sportsee.alexandredelapierre.fr/",
    codeLink: "https://github.com/AlexDelapierre/Sportsee",
  },
  {
    stack: "js",
    imageMobile: VintagoMobile,
    imageDesktop: VintagoDesktop,
    title: "Vintago",
    tags: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "JWT", "Multer"],
    description: "Application web de vente d’occasion avec interface intuitive pour publier et gérer ses annonces. Une API sécurisée avec tokens JWT assure l’authentification des utilisateurs, la protection des routes et la gestion des images, offrant une expérience fluide et fiable côté serveur.",
    codeLink: "https://github.com/AlexDelapierre/Vintago",
  },
  {
    stack: "php",
    imageMobile: TomTrocMobile,
    imageDesktop: TomTrocDesktop,
    title: "TomTroc",
    tags: ["PHP", "MVC", "MySQL", "JavaScript", "Bootstrap"],
    description: "Plateforme d’échange de livres entre particuliers : bibliothèque personnelle, profils publics et messagerie. Développée en PHP natif, sans framework, avec une architecture MVC.",
    liveLink: "https://tomtroc.alexandredelapierre.fr/",
    codeLink: "https://github.com/AlexDelapierre/TomTroc",
  },
  {
    stack: "php",
    imageMobile: RestaurantMobile,
    imageDesktop: RestaurantDesktop,
    title: "Le Quai Antique",
    tags: ["PHP", "Symfony", "Doctrine", "MySQL", "JavaScript"],
    description: "Site web pour restaurant avec gestion des menus et des réservations via un back-office sécurisé. Formulaire de réservation dynamique avec créneaux horaires et comptes utilisateurs. Design responsive, optimisé pour mobile et desktop.",
    codeLink: "https://github.com/AlexDelapierre/Le-Quai-Antique",
  },
  {
    stack: "php",
    imageMobile: SymfonyShopMobile,
    imageDesktop: SymfonyShopDesktop,
    title: "SymfonyShop",
    tags: ["PHP", "Symfony", "Doctrine", "MySQL", "JavaScript", "Bootstrap"],
    description: "Site e-commerce avec interface d’administration sécurisée et gestion complète des produits et commandes. Fonctionnalités avancées côté serveur : authentification des utilisateurs et gestion sécurisée des sessions via tokens JWT, réinitialisation des mots de passe et gestion d’images.",
    codeLink: "https://github.com/AlexDelapierre/SymfonyShop",
  },
  {
    stack: "php",
    imageMobile: RecettesMobile,
    imageDesktop: RecettesDesktop,
    title: "Cuisinea",
    tags: ["PHP", "MySQL", "HTML", "CSS", "Bootstrap"],
    description: "Application web de recettes avec espace membre permettant de créer, modifier et supprimer ses propres recettes. Gestion des comptes utilisateurs et expérience fluide grâce à un design responsive pour mobile et desktop.",
    codeLink: "https://github.com/AlexDelapierre/Cuisinea",
  },
  {
    stack: "php",
    imageMobile: BookeoMobile,
    imageDesktop: BookeoDesktop,
    title: "Bookeo",
    tags: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "Bootstrap"],
    description: "Plateforme pour gérer une collection de BD et Manga avec interface d’administration sécurisée. Possibilité d’ajouter, modifier ou supprimer des articles, et carrousel dynamique pour parcourir les visuels de manière fluide. Design responsive, mobile-first.",
    codeLink: "https://github.com/AlexDelapierre/Bookeo",
  },
];

export default projectsData;
