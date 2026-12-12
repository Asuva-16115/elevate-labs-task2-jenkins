pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                sh 'docker build -t elevate-task2 .'
            }
        }

        stage('Test') {
    steps {
        sh 'docker run --rm elevate-task2 npm test'
    }
}

        stage('Deploy') {
            steps {
                sh 'docker rm -f elevate-task2-app || true'
                sh 'docker run -d --name elevate-task2-app -p 3001:3000 elevate-task2'
            }
        }
    }
}