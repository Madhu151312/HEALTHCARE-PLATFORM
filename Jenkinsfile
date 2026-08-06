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
        stage('Login to Amazon ECR') {
            steps {
                sh '''
                aws ecr get-login-password --region ${AWS_REGION} | \
                docker login \
                --username AWS \
                --password-stdin ${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com
                '''
            }
        }
        stage('Tag Docker Images') {
            steps {
                sh '''
                docker tag healthcare/frontend:${BUILD_NUMBER} \
                ${ECR}/healthcare/frontend:${BUILD_NUMBER}

                docker tag healthcare/api-gateway:${BUILD_NUMBER} \
                ${ECR}/healthcare/api-gateway:${BUILD_NUMBER}

                docker tag healthcare/auth-service:${BUILD_NUMBER} \
                ${ECR}/healthcare/auth-service:${BUILD_NUMBER}

                docker tag healthcare/patient-service:${BUILD_NUMBER} \
                ${ECR}/healthcare/patient-service:${BUILD_NUMBER}

                docker tag healthcare/doctor-service:${BUILD_NUMBER} \
                ${ECR}/healthcare/doctor-service:${BUILD_NUMBER}

                docker tag healthcare/appointment-service:${BUILD_NUMBER} \
                ${ECR}/healthcare/appointment-service:${BUILD_NUMBER}

                docker tag healthcare/billing-service:${BUILD_NUMBER} \
                ${ECR}/healthcare/billing-service:${BUILD_NUMBER}

                docker tag healthcare/notification-service:${BUILD_NUMBER} \
                ${ECR}/healthcare/notification-service:${BUILD_NUMBER}
                '''
            }
        }
        stage('Push Images to Amazon ECR') {
            steps {
                sh '''
                docker push ${ECR}/healthcare/frontend:${BUILD_NUMBER}

                docker push ${ECR}/healthcare/api-gateway:${BUILD_NUMBER}

                docker push ${ECR}/healthcare/auth-service:${BUILD_NUMBER}

                docker push ${ECR}/healthcare/patient-service:${BUILD_NUMBER}

                docker push ${ECR}/healthcare/doctor-service:${BUILD_NUMBER}

                docker push ${ECR}/healthcare/appointment-service:${BUILD_NUMBER}

                docker push ${ECR}/healthcare/billing-service:${BUILD_NUMBER}

                docker push ${ECR}/healthcare/notification-service:${BUILD_NUMBER}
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