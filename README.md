# Jenkins CI/CD Pipeline using Docker

## Project Overview

This project demonstrates the implementation of a Continuous Integration and Continuous Deployment (CI/CD) pipeline using Jenkins, Docker, Node.js, and GitHub.

The pipeline automates application building, testing, and deployment whenever changes are detected in the GitHub repository.

The objective is to simplify software delivery through automated pipeline execution.

## Objectives

- Set up Jenkins for CI/CD automation.
- Integrate Jenkins with a GitHub repository.
- Create a declarative Jenkins pipeline.
- Automate Docker image building.
- Execute application tests.
- Deploy the application inside a Docker container.
- Configure automatic GitHub polling.

## Technologies Used

| Technology | Purpose |
|---|---|
| Jenkins | CI/CD automation |
| Docker | Application containerization |
| Node.js | Application runtime |
| JavaScript | Application development |
| Git | Version control |
| GitHub | Source code management |
| Groovy | Jenkins pipeline scripting |
| npm | Dependency management and testing |

## Project Architecture

Developer → Git Push → GitHub Repository → Jenkins SCM Checkout → Docker Image Build → Application Testing → Container Deployment

## Project Structure

```text
task-2/
│
├── Jenkinsfile
├── Dockerfile
├── package.json
├── package-lock.json
├── server.js
├── test/
├── screenshots/
└── README.md
```

## Application Details

The application is a simple HTTP server developed using Node.js.

- Application port: 3000
- Application functionality: Returns a welcome message.
- Automated testing: Node.js built-in test runner.

## Docker Implementation

The application is containerized using Docker.

The Dockerfile performs the following operations:

1. Pulls the Node.js base image.
2. Creates the application working directory.
3. Copies package configuration files.
4. Installs application dependencies.
5. Copies application source files.
6. Exposes port 3000.
7. Starts the Node.js application.

## Jenkins CI/CD Pipeline

The pipeline is defined using a declarative Jenkinsfile.

### Pipeline Stages

**1. Source Code Checkout**

Jenkins retrieves the latest source code from the GitHub repository.

**2. Build**

- Builds the Docker image using the project Dockerfile.
- Creates the image with the tag `elevate-task2`.

**3. Test**

- Executes the application tests inside the Docker image.
- Uses the command `npm test`.
- Stops the pipeline if tests fail.

**4. Deploy**

- Removes any previously deployed application container.
- Creates and starts a new Docker container.
- Maps container port 3000 to host port 3001.

### Automatic Pipeline Trigger

Jenkins is configured with Poll SCM.

Polling schedule:

```text
H/5 * * * *
```

Jenkins checks the GitHub repository approximately every five minutes for changes and triggers the pipeline when changes are detected.

## Running the Application Locally

Install dependencies:

```bash
npm install
```

Execute tests:

```bash
npm test
```

Start the application:

```bash
npm start
```

Access:

```text
http://localhost:3000
```

## Running with Docker

Build the image:

```bash
docker build -t elevate-task2 .
```

Run the container:

```bash
docker run -d -p 3001:3000 --name elevate-task2-app elevate-task2
```

Access:

```text
http://localhost:3001
```

## Jenkins Setup

Jenkins was configured locally using Docker.

The Jenkins container was configured with:

- Jenkins LTS image.
- Port 8080 for the Jenkins dashboard.
- Port 50000 for agent communication.
- Persistent Jenkins home volume.
- Docker socket access for Docker commands.

Jenkins Dashboard:

```text
http://localhost:8080
```

## GitHub Repository

[Elevate Labs Task 2 – Jenkins CI/CD](https://github.com/Asuva-16115/elevate-labs-task2-jenkins)

## Screenshots

### 1. Jenkins Pipeline Success
![Jenkins Pipeline Success](screenshots/07-Jenkins-Pipeline-Success.png)

### 2. Jenkins Console Output
![Jenkins Console Output](screenshots/08-Jenkins-Console-Output.png)

### 3. Jenkinsfile Pipeline Stages
![Jenkinsfile Pipeline Stages](screenshots/09-Jenkinsfile-Stages.png)

### 4. Docker Container Running
![Docker Container Running](screenshots/10-Docker-Container-Running.png)

### 5. Application Deployed
![Application Deployed](screenshots/11-Application-Deployed.png)

### 6. Jenkins Poll SCM Configuration
![Jenkins Poll SCM Configuration](screenshots/12-Jenkins-Poll-SCM.png)

All screenshots are available in the `screenshots/` directory.

## Project Outcome

Successfully implemented an automated CI/CD pipeline using Jenkins and Docker.

The pipeline integrates GitHub with Jenkins to automate source code checkout, Docker image building, application testing, and container deployment.

Automatic GitHub polling was configured to detect repository changes and trigger pipeline execution.

The application was successfully tested and deployed through Jenkins, demonstrating practical CI/CD automation.