def services = [
    [
        name: 'frontend',
        context: 'frontend',
        folder:'frontend',
        ecr: 'healthcare/frontend'
    ],
    [
        name: 'api-gateway',
        context: 'backend/api-gateway',
        folder:'gateway',
        ecr: 'healthcare/api-gateway'
    ],
    [
        name: 'auth-service',
        context: 'backend/auth-service',
        folder:'auth',
        ecr: 'healthcare/auth-service'
    ],
    [
        name: 'patient-service',
        context: 'backend/patient-service',
        folder:'patient',
        ecr: 'healthcare/patient-service'
    ],
    [
        name: 'doctor-service',
        context: 'backend/doctor-service',
        folder:'doctor',
        ecr: 'healthcare/doctor-service'
    ],
    [
        name: 'appointment-service',
        context: 'backend/appointment-service',
        folder:'appointment',
        ecr: 'healthcare/appointment-service'
    ],
    [
        name: 'billing-service',
        context: 'backend/billing-service',
        folder:'billing',
        ecr: 'healthcare/billing-service'
    ],
    [
        name: 'notification-service',
        context: 'backend/notification-service',
        folder:'notification',
        ecr: 'healthcare/notification-service'
    ]
]

pipeline {
    agent any

    environment {
        AWS_REGION = 'ap-south-1'
        AWS_ACCOUNT_ID = '797111435113'
        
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
        
        stage('Build Docker Images') {
            steps {
                script {
                    def builds = [:]
                    services.each { svc ->
                        builds[svc.name] = {
                            sh """
                            docker build \
                            -t ${ECR}/${svc.ecr}:${env.BUILD_NUMBER} \
                            ${svc.context}
                            """
                        }
                    }
                    parallel builds
                }
            }
        }
        stage('Update Trivy DB') {
            steps {
                sh '''
                rm -rf ~/.cache/trivy

                trivy image \
                --download-db-only
                '''
            }
        }
        stage('Trivy Image Scan') {
            steps {
                script {
                    env.IMAGE_TAG = env.BUILD_NUMBER
                    def scans = [:]
                    services.each { svc ->
                        scans[svc.name] = {
                            sh """
                                trivy image \
                                --skip-db-update \
                                --severity HIGH,CRITICAL \
                                --exit-code 1 \
                                --format table \
                                -o trivy-${svc.name}.txt \
                                ${ECR}/${svc.ecr}:${env.BUILD_NUMBER}
                            """
                        }
                    }
                    parallel scans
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
                script {
                    services.each { svc ->
                        sh """
                        docker tag \
                        ${ECR}/${svc.ecr}:${env.BUILD_NUMBER} \
                        ${ECR}/${svc.ecr}:${env.BUILD_NUMBER}
                        """
                    }
                }
            }
        }
        stage('Push Images to Amazon ECR') {
            steps {
                script {
                    services.each { svc ->
                        sh """
                        docker push ${ECR}/${svc.ecr}:${env.BUILD_NUMBER}
                        """
                    }
                }
            }
        }
        stage('Clone GitOps Repository') {
            steps {
                dir('gitops') {
                    sh 'rm -rf gitops'
                    git branch: 'main',
                        credentialsId: 'gitops-github',
                        url: 'https://github.com/madhu151312/healthcare-gitops.git'
                }
            }
        }
        stage('Update GitOps Manifests') {
            steps {
                dir('gitops') {
                    script {
                        def service = [
                            [dir: "frontend", image: "frontend"],
                            [dir: "gateway", image: "api-gateway"],
                            [dir: "auth", image: "auth-service"],
                            [dir: "patient", image: "patient-service"],
                            [dir: "doctor", image: "doctor-service"],
                            [dir: "appointment", image: "appointment-service"],
                            [dir: "billing", image: "billing-service"],
                            [dir: "notification", image: "notification-service"]
                        ]

                        service.each { svc ->
                            sh """
                            export IMAGE="797111435113.dkr.ecr.ap-south-1.amazonaws.com/healthcare/${svc.image}:${env.BUILD_NUMBER}"

                            if [ -f kubernetes/${svc.dir}/deployment.yaml ]; then
                                yq -i '.spec.template.spec.containers[0].image = strenv(IMAGE)' kubernetes/${svc.dir}/deployment.yaml
                            fi

                            if [ -f kubernetes/${svc.dir}/rollout.yaml ]; then
                                yq -i '.spec.template.spec.containers[0].image = strenv(IMAGE)' kubernetes/${svc.dir}/rollout.yaml
                            fi
                            """
                        }
                    }
                    sh '''
                        git diff
                    '''
                }
            }
        }
        stage('Push GitOps Changes') {
            steps {
                dir('gitops') {
                    withCredentials([
                        usernamePassword(
                            credentialsId: 'gitops-github',
                            usernameVariable: 'GIT_USER',
                            passwordVariable: 'GIT_TOKEN'
                        )
                    ]) {

                        sh '''
                        git config user.name ${GIT_USER}
                        git config user.email "bm271997@gmail.com"

                        git add .

                        if git diff --cached --quiet; then
                            echo "No GitOps changes."
                        else
                            git commit -m "Deploy Build '${BUILD_NUMBER}'"
                            git push https://${GIT_USER}:${GIT_TOKEN}@github.com/madhu151312/healthcare-gitops.git HEAD:main
                        fi
                        '''
                    }
                }
            }
        }
        stage('Wait For ArgoCD Sync') {
            steps {
                sleep(time: 70, unit: 'SECONDS')
            }
        }
        stage('Verify Rollout') {
            steps {
                script {
                    services.findAll { it.name != 'frontend' }.each { svc ->

                        def deployment = svc.name
                                .replace("-service","")
                                .replace("api-gateway","gateway")

                        sh """
                        kubectl rollout status deployment/${deployment} \
                        -n healthcare \
                        --timeout=180s
                        """
                    }

                    sh """
                    kubectl rollout status deployment/frontend \
                    -n healthcare \
                    --timeout=180s
                    """
                }
            }
        }

    }
    
    
    post {
        always {
            archiveArtifacts artifacts: 'trivy-*.*', fingerprint: true
        }

        success {
            slackSend(
                channel: '#deployments',
                color: 'good',
                message: "✅ Build #${env.BUILD_NUMBER} deployed successfully"
            )
        }
        failure {
            slackSend(
                channel: '#deployments',
                color: 'danger',
                message: "❌ Build #${env.BUILD_NUMBER} failed"
            )
        }
    }
}