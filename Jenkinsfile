pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
    }

    parameters {
        choice(
            name: 'DEPLOY_ENV',
            choices: ['Development', 'Staging', 'Production'],
            description: 'Select the deployment environment'
        )

        string(
            name: 'BUILD_MESSAGE',
            defaultValue: 'Student Task Manager CI Build',
            description: 'Enter a message for this build'
        )
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                sh 'echo "Source code checked out successfully"'
                sh 'git rev-parse --short HEAD'
            }
        }

        stage('Build') {
            steps {
                echo "Environment: ${params.DEPLOY_ENV}"
                echo "Build message: ${params.BUILD_MESSAGE}"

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

        stage('Deploy') {
            steps {
                sh '''
                    docker build \
                        -t student-task-manager:${BUILD_NUMBER} .
                '''
                echo 'Docker image built successfully.'
            }
        }
    }

    post {
        always {
            archiveArtifacts(
                artifacts: 'student-task-manager.zip',
                fingerprint: true,
                allowEmptyArchive: true
            )
        }
    }
}
