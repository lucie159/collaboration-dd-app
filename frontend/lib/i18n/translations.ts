export const translations = {
  en: {
    // Header
    profile: "Profile",
    logout: "Log out",

    // Auth
    login: "Log in",
    register: "Register",
    email: "Email",
    password: "Password",
    name: "Name",
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: "Already have an account?",
    signUp: "Sign up",
    signIn: "Sign in",

    // Landing
    welcomeTitle: "Welcome to DesignSync",
    welcomeSubtitle: "Collaborate seamlessly between design and development",
    getStarted: "Get Started",

    // Dashboard
    myProjects: "My Projects",
    createProject: "Create Project",
    projectName: "Project Name",
    projectDescription: "Project Description",
    create: "Create",
    cancel: "Cancel",
    designs: "designs",

    // Project
    uploadDesign: "Upload Design",
    importFromFigma: "Import from Figma",
    figmaUrl: "Figma URL",
    import: "Import",
    noDesigns: "No designs yet",
    uploadFirst: "Upload your first design to get started",

    // Design Viewer
    layers: "Layers",
    inspect: "Inspect",
    chat: "Chat",
    colors: "Colors",
    typography: "Typography",
    spacing: "Spacing",
    borders: "Borders",
    shadows: "Shadows",
    typeMessage: "Type a message...",
    send: "Send",

    // Tokens
    designTokens: "Design Tokens",
    exportTokens: "Export your design tokens in various formats",
    format: "Format",
    copyToClipboard: "Copy to Clipboard",
    download: "Download",
    copied: "Copied!",

    // Common
    loading: "Loading...",
    error: "Error",
    success: "Success",
  },
  fr: {
    // Header
    profile: "Profil",
    logout: "Se déconnecter",

    // Auth
    login: "Se connecter",
    register: "S'inscrire",
    email: "Email",
    password: "Mot de passe",
    name: "Nom",
    dontHaveAccount: "Vous n'avez pas de compte ?",
    alreadyHaveAccount: "Vous avez déjà un compte ?",
    signUp: "S'inscrire",
    signIn: "Se connecter",

    // Landing
    welcomeTitle: "Bienvenue sur DesignSync",
    welcomeSubtitle: "Collaborez facilement entre design et développement",
    getStarted: "Commencer",

    // Dashboard
    myProjects: "Mes Projets",
    createProject: "Créer un Projet",
    projectName: "Nom du Projet",
    projectDescription: "Description du Projet",
    create: "Créer",
    cancel: "Annuler",
    designs: "designs",

    // Project
    uploadDesign: "Télécharger un Design",
    importFromFigma: "Importer depuis Figma",
    figmaUrl: "URL Figma",
    import: "Importer",
    noDesigns: "Aucun design pour le moment",
    uploadFirst: "Téléchargez votre premier design pour commencer",

    // Design Viewer
    layers: "Calques",
    inspect: "Inspecter",
    chat: "Discussion",
    colors: "Couleurs",
    typography: "Typographie",
    spacing: "Espacement",
    borders: "Bordures",
    shadows: "Ombres",
    typeMessage: "Tapez un message...",
    send: "Envoyer",

    // Tokens
    designTokens: "Jetons de Design",
    exportTokens: "Exportez vos jetons de design dans différents formats",
    format: "Format",
    copyToClipboard: "Copier dans le presse-papiers",
    download: "Télécharger",
    copied: "Copié !",

    // Common
    loading: "Chargement...",
    error: "Erreur",
    success: "Succès",
  },
}

export type Language = keyof typeof translations
export type TranslationKey = keyof typeof translations.en
