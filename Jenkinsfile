pipeline {
  agent any
  environment {
    DOCKERHUB_CREDENTIALS = credentials('dockerhub-creds') // configure in Jenkins
    IMAGE_NAME = "your-dockerhub-username/yeswanth-demo-app"
  }
  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }
    stage('Build') {
      steps {
        sh 'cd app && npm ci && npm run build || true'
      }
    }
    stage('Test') {
      steps {
        sh 'cd app && npm test || true'
      }
    }
    stage('Build Image') {
      steps {
        sh 'docker build -t ${IMAGE_NAME}:$BUILD_NUMBER .'
      }
    }
    stage('Push Image') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
          sh 'echo $DOCKER_PASS | docker login -u $DOCKER_USER --password-stdin'
          sh 'docker push ${IMAGE_NAME}:$BUILD_NUMBER'
        }
      }
    }
    stage('Deploy to Kubernetes') {
      steps {
        // Assumes kubectl is configured on the Jenkins agent (kubeconfig present)
        sh 'kubectl set image deployment/demo-app demo-app=${IMAGE_NAME}:$BUILD_NUMBER --record || true'
        sh 'kubectl rollout status deployment/demo-app || true'
      }
    }
  }
  post {
    always {
      cleanWs()
    }
  }
}