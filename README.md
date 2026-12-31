# Manufacturing Production Dashboard

A small static HTML/CSS/JavaScript application for practising a GitHub-to-Jenkins-to-Docker-to-Kubernetes CI/CD pipeline.

## Run locally

1. Extract this folder on your Windows machine.
2. Open `index.html` in a web browser.
3. Click **Update Production** to test the JavaScript interaction.

## Git Bash quick start

Change to the extracted project directory, for example:

```bash
cd /d/manufacturing-devops/manufacturing-dashboard
git init
git add .
git commit -m "Initial manufacturing dashboard application"
git branch -M main
```

Create an empty GitHub repository named `manufacturing-dashboard`, then connect and push:

```bash
git remote add origin https://github.com/YOUR_USERNAME/manufacturing-dashboard.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. If this folder is already a Git repository, do not run `git init` again; check `git status` and continue with the appropriate remote/push commands.
