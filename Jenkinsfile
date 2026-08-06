pipeline {
    agent any

    environment {
        AWS_REGION = 'ap-south-1'
        AWS_ACCOUNT_ID = '797111435113'
        IMAGE_TAG = "${BUILD_NUMBER}"
        ECR = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"
    }

    stages {
        stage('Verify Branch') {
            when {
                branch 'main'
            }
            steps {
                echo "Building main branch..."
            }
        }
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

        stage('SonarQube Analysis') {
            steps {
                script {
                    def scannerHome = tool 'SonarScanner'

                    withSonarQubeEnv('SonarQube') {
                        sh """
                        ${scannerHome}/bin/sonar-scanner \
                        -Dsonar.projectKey=healthcare-platform \
                        -Dsonar.projectName=Healthcare-Platform \
                        -Dsonar.sources=. \
                        -Dsonar.sourceEncoding=UTF-8
                        """
                    }
                }
            }
        }
        stage('Trivy Filesystem Scan') {
            steps {
                sh '''
                trivy fs \
                --severity HIGH,CRITICAL \
                --exit-code 0 \
                .
                '''
            }
        }
        stage('Build Docker Images') {
            steps {
                script {
                    sh """
                    docker build -t healthcare/frontend:${BUILD_NUMBER} frontend
                    docker build -t healthcare/api-gateway:${BUILD_NUMBER} backend/api-gateway
                    docker build -t healthcare/auth-service:${BUILD_NUMBER} backend/auth-service
                    docker build -t healthcare/patient-service:${BUILD_NUMBER} backend/patient-service
                    docker build -t healthcare/doctor-service:${BUILD_NUMBER} backend/doctor-service
                    docker build -t healthcare/appointment-service:${BUILD_NUMBER} backend/appointment-service
                    docker build -t healthcare/billing-service:${BUILD_NUMBER} backend/billing-service
                    docker build -t healthcare/notification-service:${BUILD_NUMBER} backend/notification-service
                    """
                }
            }
        }
    }
    
    
    post {
        always {
            cleanWs()
        }
    }
}