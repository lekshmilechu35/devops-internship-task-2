
pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                echo 'Building Node.js application'
                sh 'docker build -t jenkins-cicd-app .'
            }
        }

        stage('Test') {
            steps {
                echo 'Testing application'
                sh 'docker run --rm jenkins-cicd-app node --test'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application'
                sh 'docker stop jenkins-cicd-app || true'
                sh 'docker rm jenkins-cicd-app || true'
                sh 'docker run -d --name jenkins-cicd-app -p 3000:3000 jenkins-cicd-app'
            }
        }
    }
}
