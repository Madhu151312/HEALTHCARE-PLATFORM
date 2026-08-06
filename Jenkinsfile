pipeline {
    agent any

    environment {
        AWS_REGION = 'ap-south-1'
        AWS_ACCOUNT_ID = '797111435113'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Tools') {
            steps {
                sh '''
                java -version
                docker --version
                kubectl version --client
                helm version
                trivy --version
                aws --version
                '''
            }
        }
    }

    post {
        always {
            cleanWs()
        }
    }
}