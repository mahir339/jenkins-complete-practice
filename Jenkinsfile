
pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
    }

    environment {
        IMAGE_NAME = 'mahir339/student-task-manager'
    }

    parameters {
        choice(
            name: 'DEPLOY_ENV',
            choices: ['Development', 'Staging', 'Production'],
            description: 'Select deployment environment'
        )

        string(
            name: 'BUILD_MESSAGE',
            defaultValue: 'Student Task Manager CI Build',
            description: 'Build description'
        )
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                sh 'git rev-parse --short HEAD'
            }
        }

        stage('Build') {
            steps {
                echo "Environment: ${params.DEPLOY_ENV}"
                echo "Message: ${params.BUILD_MESSAGE}"

                sh '''
                    test -f index.html
                    test -f style.css
                    test -f script.js

                    rm -f student-task-manager.zip

                    zip -r student-task-manager.zip \
                        index.html style.css script.js README.md Dockerfile tests/
                '''
            }
        }

        stage('Test') {
            steps {
                sh './tests/test.sh'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh '''
                    docker build -t "$IMAGE_NAME:$BUILD_NUMBER" .
                    docker tag "$IMAGE_NAME:$BUILD_NUMBER" "$IMAGE_NAME:latest"
                '''
            }
        }

        stage('Trivy Image Scan') {
            steps {
                sh '''
                    trivy image \
                        --severity HIGH,CRITICAL \
                        --exit-code 1 \
                        "$IMAGE_NAME:$BUILD_NUMBER"
                '''
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-creds',
                        usernameVariable: 'DOCKERHUB_USER',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    sh '''
                        set +x
                        trap 'docker logout >/dev/null 2>&1 || true' EXIT

                        printf '%s' "$DOCKERHUB_TOKEN" |
                            docker login \
                            --username "$DOCKERHUB_USER" \
                            --password-stdin

                        docker push "$IMAGE_NAME:$BUILD_NUMBER"
                        docker push "$IMAGE_NAME:latest"
                    '''
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts(
                artifacts: 'student-task-manager.zip',
                fingerprint: true,
                allowEmptyArchive: false
            )
        }
    }
}
