#!/bin/bash

# Script de configuration GitHub pour Camille Personal Branding
echo "🚀 Configuration du repository GitHub..."

# Initialiser Git si pas déjà fait
if [ ! -d ".git" ]; then
    echo "📁 Initialisation du repository Git..."
    git init
fi

# Ajouter tous les fichiers
echo "📦 Ajout des fichiers..."
git add .

# Premier commit
echo "💾 Premier commit..."
git commit -m "🎉 Initial commit: Site portfolio Camille Clément

- Design responsive moderne
- Sections: Hero, À propos, Expériences, Portfolio, Services, Simulateur, Contact
- Images optimisées (400x400px photo, 120x60px logos)
- Animations CSS fluides
- Navigation latérale interactive
- Simulateur de stratégie personnalisé
- Formulaire de contact fonctionnel"

echo "✅ Repository prêt pour GitHub !"
echo ""
echo "📋 Prochaines étapes :"
echo "1. Créer un nouveau repository sur GitHub"
echo "2. Ajouter l'origin remote :"
echo "   git remote add origin https://github.com/VOTRE-USERNAME/camille-personal-branding.git"
echo "3. Push vers GitHub :"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "🌐 Pour déployer sur GitHub Pages :"
echo "1. Aller dans Settings > Pages"
echo "2. Source: Deploy from a branch"
echo "3. Branch: main / (root)"
echo "4. Save"
echo ""
echo "🎯 Votre site sera disponible à :"
echo "https://VOTRE-USERNAME.github.io/camille-personal-branding"
