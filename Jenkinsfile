pipeline {
  agent any

  environment {
    IMAGE = 'faryha1/myapp'
    DOCKERHUB = credentials('dockerhub-creds')
  }

  triggers { pollSCM('* * * * *') }

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Test') {
      steps {
        sh 'npm ci'
        sh 'npm test'
      }
      post {
        always { junit allowEmptyResults: true, testResults: 'test-results/junit.xml' }
      }
    }

    stage('Build Image') {
      steps { sh 'docker build -t $IMAGE:$BUILD_NUMBER -t $IMAGE:latest .' }
    }

    stage('Push') {
      steps {
        sh 'echo $DOCKERHUB_PSW | docker login -u $DOCKERHUB_USR --password-stdin'
        sh 'docker push $IMAGE:$BUILD_NUMBER'
        sh 'docker push $IMAGE:latest'
      }
    }

    stage('Deploy') {
      steps {
        sh 'docker rm -f myapp || true'
        sh 'docker run -d --name myapp -p 3000:80 $IMAGE:latest'
      }
    }
  }
}
