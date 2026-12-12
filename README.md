# Automated CI/CD Pipeline using GitHub Actions and Docker

## Project Overview

This project demonstrates the implementation of a Continuous Integration and Continuous Deployment (CI/CD) pipeline using GitHub Actions, Node.js and Docker.

The pipeline automates dependency installation, application testing, Docker image building and publishing the Docker image to DockerHub whenever code is pushed to the main branch.

## Technologies Used

- Node.js – Application runtime
- JavaScript – Application development
- Git – Version control
- GitHub – Source code management
- GitHub Actions – CI/CD automation
- Docker – Application containerization
- DockerHub – Docker image repository
- YAML – Workflow configuration

## Project Architecture

Developer → Git Push → GitHub Repository → GitHub Actions → Install Dependencies → Run Tests → Build Docker Image → DockerHub Authentication → Push Docker Image

## Project Structure

```text
task-1/
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml
│
├── test/
│
├── Dockerfile
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Application Details

The application is a simple HTTP server developed using Node.js.

It listens on port 3000 and returns a welcome message when accessed through a browser.

## Docker Implementation

The application is containerized using Docker.

Dockerfile is used to:

1. Pull the Node.js base image.
2. Set the working directory.
3. Copy package configuration files.
4. Install dependencies.
5. Copy application files.
6. Expose port 3000.
7. Start the Node.js application.

## CI/CD Pipeline Implementation

GitHub Actions automates the following stages:

### 1. Checkout Repository
Retrieves the latest source code from GitHub.

### 2. Setup Node.js
Configures the Node.js environment.

### 3. Install Dependencies
Installs dependencies using npm ci.

### 4. Run Tests
Executes automated application tests using npm test.

### 5. DockerHub Authentication
Authenticates with DockerHub using GitHub repository secrets.

### 6. Build and Push Docker Image
Builds the Docker image and automatically publishes it to DockerHub.

The pipeline publishes two image tags:

- latest
- GitHub commit SHA

## DockerHub Repository

Docker image:

`asuvathaman/elevate-labs-task1`

DockerHub Repository:

https://hub.docker.com/r/asuvathaman/elevate-labs-task1

## Running the Application Locally

Install dependencies:

```bash
npm install
```

Run tests:

```bash
npm test
```

Start the application:

```bash
npm start
```

Access the application:

`http://localhost:3000`

## Running with Docker

Build the Docker image:

```bash
docker build -t elevate-labs-task1 .
```

Run the container:

```bash
docker run -d -p 3000:3000 --name elevate-task1-container elevate-labs-task1
```

Access:

`http://localhost:3000`

## Pulling the Published Docker Image

```bash
docker pull asuvathaman/elevate-labs-task1:latest
```

## GitHub Repository

https://github.com/Asuva-16115/elevate-labs-task1-cicd

## Project Screenshots

### 1. GitHub Actions – Successful Pipeline
![GitHub Actions Success](screenshots/01-GitHub-Actions-Success.png)

### 2. CI/CD Pipeline Execution Steps
![CI/CD Pipeline Steps](screenshots/02-CICD-Pipeline-Steps.png)

### 3. DockerHub Repository
![DockerHub Repository](screenshots/03-DockerHub-Repository.png)

### 4. Published Docker Image – Latest Tag
![DockerHub Latest Tag](screenshots/04-DockerHub-Latest-Tag.png)

### 5. Docker Container Running
![Docker Container Running](screenshots/05-Docker-Container-Running.png)

### 6. Application Running
![Application Running](screenshots/06-Application-Running.png)

## Project Outcome

Successfully implemented an automated CI/CD pipeline that integrates GitHub Actions with Docker and DockerHub.

The implementation demonstrates automated application testing, Docker image creation and publishing through a GitHub-based workflow.