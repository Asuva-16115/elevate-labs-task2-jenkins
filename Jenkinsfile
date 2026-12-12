pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build') {
            steps {
                sh 'docker build -t elevate-task2 .'
            }
        }

        stage('Test') {
            steps {
                sh 'npm install'
                sh 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker run -d --name elevate-task2-app -p 3001:3000 elevate-task2 || docker start elevate-task2-app'
            }
        }
    }
}