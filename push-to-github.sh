#!/bin/bash

echo "🎁 Gifts Master - GitHub Setup Script"
echo "======================================"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    echo "   Visit: https://git-scm.com/downloads"
    exit 1
fi

echo "This script will help you push this project to your GitHub account."
echo ""

# Get GitHub username
read -p "Enter your GitHub username: " github_username

if [ -z "$github_username" ]; then
    echo "❌ GitHub username cannot be empty"
    exit 1
fi

# Get repository name
read -p "Enter repository name (default: gifts-master-demo): " repo_name
repo_name=${repo_name:-gifts-master-demo}

echo ""
echo "📋 Summary:"
echo "   GitHub Username: $github_username"
echo "   Repository Name: $repo_name"
echo "   Repository URL: https://github.com/$github_username/$repo_name"
echo ""

read -p "Continue? (y/n): " confirm
if [ "$confirm" != "y" ]; then
    echo "Cancelled."
    exit 0
fi

echo ""
echo "🔧 Setting up Git repository..."

# Initialize git if not already initialized
if [ ! -d .git ]; then
    git init
    echo "✅ Git repository initialized"
else
    echo "ℹ️  Git repository already exists"
fi

# Update README with correct username
sed -i.bak "s/YOUR_USERNAME/$github_username/g" README.md
rm -f README.md.bak
echo "✅ Updated README with your username"

# Add all files
git add .
echo "✅ Added all files to Git"

# Create initial commit
git commit -m "Initial commit: Gifts Master demo platform" || echo "ℹ️  Files already committed"
echo "✅ Created initial commit"

# Add remote
git remote remove origin 2>/dev/null
git remote add origin "https://github.com/$github_username/$repo_name.git"
echo "✅ Added remote repository"

# Set main branch
git branch -M main
echo "✅ Set main branch"

echo ""
echo "📤 Ready to push to GitHub!"
echo ""
echo "⚠️  IMPORTANT: Before running the push command, make sure you:"
echo "   1. Created the repository on GitHub: https://github.com/new"
echo "   2. Repository name should be: $repo_name"
echo "   3. Keep it public for easy deployment"
echo ""

read -p "Have you created the repository on GitHub? (y/n): " created
if [ "$created" != "y" ]; then
    echo ""
    echo "Please create the repository first:"
    echo "1. Go to: https://github.com/new"
    echo "2. Repository name: $repo_name"
    echo "3. Keep it public"
    echo "4. Don't add README, .gitignore, or license (we already have them)"
    echo "5. Click 'Create repository'"
    echo ""
    echo "Then run this script again or manually push with:"
    echo "   git push -u origin main"
    exit 0
fi

echo ""
echo "🚀 Pushing to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ SUCCESS! Your code is now on GitHub!"
    echo ""
    echo "🌐 Repository URL: https://github.com/$github_username/$repo_name"
    echo ""
    echo "🚀 Next steps:"
    echo "   1. Visit your repository on GitHub"
    echo "   2. Deploy to Vercel: https://vercel.com/new/clone?repository-url=https://github.com/$github_username/$repo_name"
    echo "   3. Or click 'Deploy' button in your README"
    echo ""
else
    echo ""
    echo "❌ Push failed. This might be because:"
    echo "   - Repository doesn't exist on GitHub"
    echo "   - You need to authenticate (enter GitHub username and token)"
    echo "   - Repository already has content"
    echo ""
    echo "💡 Tips:"
    echo "   - Use a Personal Access Token as password"
    echo "   - Create token at: https://github.com/settings/tokens"
    echo "   - Or use GitHub CLI: gh auth login"
fi
